import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { doc, setDoc, getDoc } from 'firebase/firestore'
import { db } from '../firebase/config'
import phoneAuthService from '../services/phoneAuthService'
import { FaPhone, FaCheck, FaTimes, FaArrowLeft, FaExclamationTriangle, FaRefresh } from 'react-icons/fa'
import './LinkPhoneNumber.css'

const LinkPhoneNumber = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { currentUser } = useAuth()
  
  const [phoneNumber, setPhoneNumber] = useState('')
  const [otpCode, setOtpCode] = useState('')
  const [confirmationResult, setConfirmationResult] = useState(null)
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)
  const [recaptchaLoaded, setRecaptchaLoaded] = useState(false)
  const [profileFixed, setProfileFixed] = useState(false)

  // **ENHANCED: Profile checking and reCAPTCHA setup**
  useEffect(() => {
    const initializeComponent = async () => {
      if (!currentUser) return

      try {
        console.log('🔄 Initializing LinkPhoneNumber component')
        
        // Check and fix profile
        await checkAndFixProfile()
        
        // Test reCAPTCHA setup
        const recaptchaTest = phoneAuthService.testRecaptchaSetup()
        console.log('🧪 reCAPTCHA setup test:', recaptchaTest)
        
        if (!recaptchaTest.containerExists) {
          console.error('❌ reCAPTCHA container missing from DOM')
          setMessage('Component initialization error. Please refresh the page.')
          setIsError(true)
          return
        }
        
        setRecaptchaLoaded(true)
        console.log('✅ Component initialized successfully')
        
      } catch (error) {
        console.error('❌ Component initialization failed:', error)
        setMessage('Initialization failed: ' + error.message)
        setIsError(true)
      }
    }

    initializeComponent()

    // Set phone number from navigation state
    if (location.state?.phoneNumber) {
      setPhoneNumber(location.state.phoneNumber)
    }
    if (location.state?.message && !location.state?.needsProfileFix) {
      setMessage(location.state.message)
      setIsError(!!location.state.profileError)
    }
  }, [currentUser, location.state])

  // **ENHANCED: Profile checking and fixing**
  const checkAndFixProfile = async () => {
    try {
      console.log('🔍 Checking profile for user:', currentUser.uid)
      
      const userDoc = await getDoc(doc(db, 'users', currentUser.uid))
      
      if (!userDoc.exists()) {
        console.log('⚠️ Profile missing, attempting to recreate...')
        
        if (location.state?.profileData) {
          console.log('📝 Recreating profile from state data')
          
          await setDoc(doc(db, 'users', currentUser.uid), {
            ...location.state.profileData,
            uid: currentUser.uid,
            profileFixed: true,
            fixedAt: new Date(),
            fixedFrom: 'linkPhoneComponent'
          }, { merge: true })
          
          console.log('✅ Profile recreated successfully')
          setMessage('Profile restored successfully. Please continue with phone verification.')
          setIsError(false)
        } else {
          console.log('📝 Creating basic profile')
          
          const basicProfile = {
            uid: currentUser.uid,
            email: currentUser.email,
            createdAt: new Date(),
            updatedAt: new Date(),
            profileComplete: false,
            needsCompletion: true,
            createdFrom: 'linkPhoneComponent'
          }
          
          await setDoc(doc(db, 'users', currentUser.uid), basicProfile, { merge: true })
          console.log('✅ Basic profile created')
          setMessage('Basic profile created. Please complete after phone verification.')
          setIsError(false)
        }
      } else {
        console.log('✅ Profile exists:', userDoc.data())
      }
      
      setProfileFixed(true)
      
    } catch (error) {
      console.error('❌ Error checking/fixing profile:', error)
      setMessage('Profile check failed: ' + error.message)
      setIsError(true)
    }
  }

  // Format phone number input
  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, '')
    if (value.length <= 10) {
      setPhoneNumber(value)
    }
  }

  // **ENHANCED: Send OTP with comprehensive error handling**
  const handleSendOTP = async (e) => {
    e.preventDefault()
    
    console.log('📱 Starting OTP send process:', {
      phoneNumber: phoneNumber,
      formatted: `+91${phoneNumber}`,
      isValid: /^[6-9]\d{9}$/.test(phoneNumber),
      profileFixed: profileFixed,
      recaptchaLoaded: recaptchaLoaded
    })

    // Validation checks
    if (!phoneNumber || phoneNumber.length !== 10) {
      setMessage('Please enter a valid 10-digit mobile number')
      setIsError(true)
      return
    }

    if (!/^[6-9]/.test(phoneNumber)) {
      setMessage('Please enter a valid Indian mobile number starting with 6-9')
      setIsError(true)
      return
    }

    if (!profileFixed) {
      setMessage('Profile not ready. Please wait or refresh the page.')
      setIsError(true)
      return
    }

    if (!recaptchaLoaded) {
      setMessage('reCAPTCHA not loaded. Please refresh the page.')
      setIsError(true)
      return
    }

    setLoading(true)
    setMessage('')
    setIsError(false)

    try {
      // Test Firebase connection first
      console.log('🔍 Testing Firebase connection...')
      const connectionTest = await phoneAuthService.testFirebaseConnection()
      if (!connectionTest.success) {
        throw new Error('Firebase connection failed: ' + connectionTest.error)
      }
      console.log('✅ Firebase connection OK')

      // Test reCAPTCHA setup
      const recaptchaTest = phoneAuthService.testRecaptchaSetup()
      if (!recaptchaTest.containerExists) {
        throw new Error('reCAPTCHA container not found. Please refresh the page.')
      }
      console.log('✅ reCAPTCHA setup OK')

      // Clear any existing reCAPTCHA
      phoneAuthService.clearRecaptcha()

      // Format and send OTP
      const formattedPhone = `+91${phoneNumber}`
      console.log('📨 Sending OTP to:', formattedPhone)
      
      const result = await phoneAuthService.linkPhoneToUser(formattedPhone)
      console.log('📱 OTP send result:', result)
      
      if (result.success) {
        setConfirmationResult(result.confirmationResult)
        setStep(2)
        setMessage(result.message)
        setIsError(false)
        console.log('✅ OTP sent successfully')
      } else {
        console.error('❌ OTP send failed:', result.error)
        setMessage(result.error)
        setIsError(true)
        
        // If reCAPTCHA error, suggest refresh
        if (result.error.includes('reCAPTCHA') || result.error.includes('captcha')) {
          setMessage(result.error + ' Please refresh the page and try again.')
        }
      }
    } catch (error) {
      console.error('❌ Unexpected error:', error)
      setMessage('Unexpected error: ' + error.message)
      setIsError(true)
    }
    
    setLoading(false)
  }

  // **ENHANCED: OTP verification with better error handling**
  const handleVerifyOTP = async (e) => {
    e.preventDefault()
    
    if (!otpCode || otpCode.length !== 6) {
      setMessage('Please enter a valid 6-digit OTP')
      setIsError(true)
      return
    }

    if (!/^\d{6}$/.test(otpCode)) {
      setMessage('OTP should contain only numbers')
      setIsError(true)
      return
    }

    setLoading(true)
    setMessage('')
    setIsError(false)

    try {
      console.log('🔐 Verifying OTP...')
      const result = await phoneAuthService.verifyPhoneOTP(confirmationResult, otpCode)
      
      if (result.success) {
        // Update profile to mark registration as complete
        const updateData = {
          phoneVerified: true,
          registrationComplete: true,
          verificationCompletedAt: new Date(),
          updatedAt: new Date()
        }

        // If we have profile data from registration, ensure it's saved
        if (location.state?.profileData) {
          Object.assign(updateData, {
            firstName: location.state.profileData.firstName,
            lastName: location.state.profileData.lastName,
            displayName: location.state.profileData.displayName,
            profileComplete: true
          })
        }

        await setDoc(doc(db, 'users', currentUser.uid), updateData, { merge: true })
        console.log('✅ Profile updated with verification status')

        setMessage(result.message)
        setIsError(false)
        
        // Redirect after success
        setTimeout(() => {
          if (location.state?.isNewUser) {
            navigate('/profile', { 
              state: { 
                message: 'Registration completed successfully! Your phone is verified and profile is saved.',
                isNewUser: true
              }
            })
          } else {
            navigate('/profile', { 
              state: { 
                message: 'Phone number verified successfully!' 
              }
            })
          }
        }, 2000)
      } else {
        console.error('❌ OTP verification failed:', result.error)
        setMessage(result.error)
        setIsError(true)
      }
    } catch (error) {
      console.error('❌ OTP verification error:', error)
      setMessage('Failed to verify OTP: ' + error.message)
      setIsError(true)
    }
    
    setLoading(false)
  }

  // **NEW: Refresh component and reCAPTCHA**
  const handleRefresh = () => {
    phoneAuthService.clearRecaptcha()
    setStep(1)
    setOtpCode('')
    setConfirmationResult(null)
    setMessage('')
    setIsError(false)
    setRecaptchaLoaded(false)
    
    // Reload component
    setTimeout(() => {
      window.location.reload()
    }, 1000)
  }

  // **NEW: Resend OTP**
  const handleResendOTP = async () => {
    phoneAuthService.clearRecaptcha()
    setOtpCode('')
    setConfirmationResult(null)
    setStep(1)
    setMessage('Please request a new OTP')
    setIsError(false)
  }

  return (
    <div className="link-phone-container">
      <div className="link-phone-card">
        <div className="card-header">
          <button 
            className="back-btn"
            onClick={() => navigate(-1)}
          >
            <FaArrowLeft />
          </button>
          <h2>
            <FaPhone className="title-icon" />
            Verify Phone Number
          </h2>
          <button 
            className="refresh-btn"
            onClick={handleRefresh}
            title="Refresh reCAPTCHA"
          >
            <FaRefresh />
          </button>
        </div>

        <div className="card-content">
          {/* Profile Status Indicators */}
          {location.state?.needsProfileFix && (
            <div className="profile-status warning">
              <FaExclamationTriangle />
              <div>
                <h4>Profile Setup Required</h4>
                <p>Your account was created but profile needs completion. We'll fix this during verification.</p>
              </div>
            </div>
          )}

          {profileFixed && location.state?.isNewUser && (
            <div className="profile-status success">
              <FaCheck />
              <div>
                <h4>Profile Ready</h4>
                <p>Your profile has been saved successfully. Continue with phone verification.</p>
              </div>
            </div>
          )}

          {/* reCAPTCHA Status Indicator */}
          {!recaptchaLoaded && step === 1 && (
            <div className="profile-status warning">
              <FaExclamationTriangle />
              <div>
                <h4>Loading Security Verification</h4>
                <p>Please wait while reCAPTCHA loads. If it doesn't load, try refreshing the page.</p>
              </div>
            </div>
          )}

          {step === 1 && (
            <form onSubmit={handleSendOTP} className="phone-form">
              <p className="form-description">
                {location.state?.isNewUser 
                  ? 'Complete your registration by verifying your phone number'
                  : 'Link your phone number for secure OTP-based password reset'
                }
              </p>

              <div className="form-group">
                <label htmlFor="phoneNumber">Mobile Number</label>
                <div className="phone-input-wrapper">
                  <span className="country-code">+91</span>
                  <input
                    type="tel"
                    id="phoneNumber"
                    value={phoneNumber}
                    onChange={handlePhoneChange}
                    placeholder="9876543210"
                    className="form-control phone-input"
                    maxLength="10"
                    disabled={loading}
                    required
                  />
                </div>
                <small className="form-help">
                  Enter your 10-digit Indian mobile number
                </small>
              </div>
              
              {/* **CRITICAL: reCAPTCHA container with enhanced styling** */}
              <div 
                id="recaptcha-container" 
                className="recaptcha-container"
                style={{ 
                  display: 'block',
                  visibility: 'visible',
                  minHeight: '78px',
                  margin: '20px auto',
                  textAlign: 'center',
                  clear: 'both',
                  width: '100%'
                }}
              ></div>
              
              <button 
                type="submit" 
                disabled={loading || phoneNumber.length !== 10 || !profileFixed || !recaptchaLoaded} 
                className="btn-primary"
              >
                {loading ? (
                  <>
                    <div className="loading-spinner"></div>
                    Sending OTP...
                  </>
                ) : (
                  <>
                    <FaPhone />
                    Send OTP
                  </>
                )}
              </button>

              <div className="security-info">
                <h4>Why verify your phone?</h4>
                <ul>
                  <li>🔐 Secure OTP-based password reset</li>
                  <li>📱 Order updates and notifications</li>
                  <li>🛡️ Enhanced account security</li>
                  <li>📞 Account recovery assistance</li>
                </ul>
              </div>

              {/* **NEW: Troubleshooting section** */}
              <div className="troubleshooting-info">
                <h4>Having trouble?</h4>
                <ul>
                  <li>• Ensure ad blockers are disabled</li>
                  <li>• Check your internet connection</li>
                  <li>• Try refreshing the page</li>
                  <li>• Make sure cookies are enabled</li>
                </ul>
              </div>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleVerifyOTP} className="otp-form">
              <p className="form-description">
                Enter the 6-digit OTP sent to <strong>+91{phoneNumber}</strong>
              </p>

              <div className="form-group">
                <label htmlFor="otpCode">Enter OTP</label>
                <input
                  type="text"
                  id="otpCode"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="123456"
                  className="form-control otp-input"
                  maxLength="6"
                  disabled={loading}
                  autoComplete="one-time-code"
                  required
                />
                <small className="form-help">
                  Check your SMS for the verification code
                </small>
              </div>
              
              <button 
                type="submit" 
                disabled={loading || otpCode.length !== 6} 
                className="btn-primary"
              >
                {loading ? (
                  <>
                    <div className="loading-spinner"></div>
                    Verifying...
                  </>
                ) : (
                  <>
                    <FaCheck />
                    Verify OTP
                  </>
                )}
              </button>
              
              <div className="form-actions">
                <button 
                  type="button" 
                  onClick={handleResendOTP} 
                  className="btn-secondary"
                  disabled={loading}
                >
                  Change Number
                </button>
                
                <button 
                  type="button" 
                  onClick={() => {
                    setStep(1)
                    setOtpCode('')
                  }} 
                  className="btn-link"
                  disabled={loading}
                >
                  Resend OTP
                </button>
              </div>
            </form>
          )}

          {/* Message Display */}
          {message && (
            <div className={`message ${isError ? 'error' : 'success'}`}>
              {isError ? <FaTimes /> : <FaCheck />}
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default LinkPhoneNumber
