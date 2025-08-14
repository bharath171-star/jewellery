import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FaPhone, FaShieldAlt, FaArrowLeft } from 'react-icons/fa';
import './LinkPhone.css';

const LinkPhone = () => {
  const { linkPhoneNumber, verifyPhoneCode } = useAuth();
  const navigate = useNavigate();
  
  const [step, setStep] = useState(1); // 1: Enter phone, 2: Verify code
  const [phoneNumber, setPhoneNumber] = useState('+91');
  const [displayNumber, setDisplayNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [confirmation, setConfirmation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Validate Indian phone number format
  const validateIndianPhone = (number) => {
    // Remove +91 prefix for validation
    const cleanNumber = number.replace('+91', '');
    // Must be exactly 10 digits starting with 6-9
    return /^[6-9]\d{9}$/.test(cleanNumber);
  };

  // Handle phone number input - restrict to Indian numbers only
  const handlePhoneInput = (e) => {
    let value = e.target.value;
    
    // Always ensure +91 prefix
    if (!value.startsWith('+91')) {
      value = '+91';
    }
    
    // Remove everything except digits after +91
    const digitsOnly = value.replace('+91', '').replace(/\D/g, '');
    
    // Limit to 10 digits and must start with 6, 7, 8, or 9
    if (digitsOnly.length === 0) {
      setPhoneNumber('+91');
      setDisplayNumber('');
      return;
    }
    
    // Check if first digit is valid (6-9)
    const firstDigit = digitsOnly.charAt(0);
    if (!/[6-9]/.test(firstDigit)) {
      setError('Indian mobile numbers must start with 6, 7, 8, or 9');
      return;
    }
    
    // Limit to maximum 10 digits
    const limitedDigits = digitsOnly.substring(0, 10);
    const formattedNumber = `+91${limitedDigits}`;
    
    setPhoneNumber(formattedNumber);
    setDisplayNumber(limitedDigits);
    setError(''); // Clear error when valid input
  };

  // Enhanced error handling for Indian numbers
  const getIndianSpecificError = (error) => {
    const errorMessage = error.toLowerCase();
    
    if (errorMessage.includes('too-many-requests')) {
      return 'Too many OTP requests. Please wait 24 hours before trying again.';
    }
    if (errorMessage.includes('invalid-phone-number')) {
      return 'Invalid Indian phone number. Please use format: +91XXXXXXXXXX';
    }
    if (errorMessage.includes('quota-exceeded')) {
      return 'Daily SMS limit exceeded. Please try tomorrow.';
    }
    if (errorMessage.includes('missing-client-identifier')) {
      return 'App verification failed. Please check your internet connection and try again.';
    }
    if (errorMessage.includes('credential-already-in-use')) {
      return 'This phone number is already linked to another account.';
    }
    return 'OTP delivery failed. This may be due to DND settings or network issues.';
  };

  const handleSendCode = async (e) => {
    e.preventDefault();
    
    if (!validateIndianPhone(phoneNumber)) {
      setError('Please enter a valid 10-digit Indian mobile number');
      return;
    }
    
    setLoading(true);
    setError('');

    try {
      console.log('Setting up reCAPTCHA...');
      
      // Wait a bit for reCAPTCHA to initialize
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('Sending OTP to:', phoneNumber);
      const result = await linkPhoneNumber(phoneNumber);
      
      if (result.success) {
        setConfirmation(result.confirmation);
        setStep(2);
        setError(''); // Clear any previous errors
      } else {
        const errorMsg = getIndianSpecificError(result.error || 'Failed to send OTP');
        setError(errorMsg);
      }
    } catch (err) {
      console.error('Phone verification error:', err);
      const errorMsg = getIndianSpecificError(err.message || err.toString());
      setError(errorMsg + ' If you\'re on DND, you may not receive the OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e) => {
    e.preventDefault();
    
    if (!verificationCode || verificationCode.length !== 6) {
      setError('Please enter the complete 6-digit verification code');
      return;
    }
    
    setLoading(true);
    setError('');

    try {
      const result = await verifyPhoneCode(confirmation, verificationCode);
      if (result.success) {
        // Navigate back to account settings with success message
        navigate('/account-settings?tab=phone&success=linked');
      } else {
        let errorMsg = result.error || 'Invalid verification code';
        
        if (errorMsg.toLowerCase().includes('invalid-verification-code')) {
          errorMsg = 'Invalid verification code. Please check and try again.';
        } else if (errorMsg.toLowerCase().includes('code-expired')) {
          errorMsg = 'Verification code has expired. Please request a new one.';
        }
        setError(errorMsg);
      }
    } catch (err) {
      console.error('Verification error:', err);
      setError('Failed to verify code. Please check the code and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendCode = async () => {
    setVerificationCode('');
    setError('');
    await handleSendCode({ preventDefault: () => {} });
  };

  return (
    <div className="link-phone-page">
      <div className="container">
        <div className="link-phone-card">
          {/* Header */}
          <div className="card-header">
            <button 
              onClick={() => navigate('/account-settings')} 
              className="back-btn"
            >
              <FaArrowLeft /> Back to Settings
            </button>
            
            <div className="header-content">
              <FaPhone className="header-icon" />
              <h1>Link Indian Mobile Number</h1>
              <p>Secure your LumiBella account with mobile verification</p>
            </div>
          </div>

          {/* Step 1: Enter Phone Number */}
          {step === 1 && (
            <div className="step-content">
              <div className="step-header">
                <h2>Enter Your Indian Mobile Number</h2>
                <p>We'll send a verification code to your mobile number</p>
                <div className="info-box">
                  <strong>✓ Only Indian mobile numbers are supported</strong>
                  <br />
                  <small>Numbers must start with 6, 7, 8, or 9</small>
                </div>
              </div>

              <form onSubmit={handleSendCode} className="phone-form">
                <div className="form-group">
                  <label>Indian Mobile Number</label>
                  <div className="phone-input-wrapper">
                    <span className="country-code">🇮🇳 +91</span>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={handlePhoneInput}
                      placeholder="+91 98765 43210"
                      maxLength={13}
                      className="phone-input"
                      required
                    />
                  </div>
                  <small>Format: +91 followed by 10 digits starting with 6, 7, 8, or 9</small>
                  
                  {displayNumber && displayNumber.length === 10 && (
                    <div className="number-preview">
                      <strong>Number to verify: +91 {displayNumber}</strong>
                    </div>
                  )}
                </div>

                {error && <div className="error-message">{error}</div>}

                <button 
                  type="submit" 
                  disabled={loading || !validateIndianPhone(phoneNumber)} 
                  className="btn-primary"
                >
                  {loading ? 'Sending OTP...' : 'Send Verification Code'}
                </button>
                
                <div className="tips-section">
                  <h4>📱 Tips for successful OTP delivery:</h4>
                  <ul>
                    <li>Ensure your mobile has good network coverage</li>
                    <li>Check if your number is on DND - may block OTPs</li>
                    <li>Wait up to 3 minutes for the OTP to arrive</li>
                    <li>Check your SMS inbox and spam folder</li>
                    <li>Try during off-peak hours for better delivery</li>
                  </ul>
                </div>
              </form>
            </div>
          )}

          {/* Step 2: Verify Code */}
          {step === 2 && (
            <div className="step-content">
              <div className="verification-info">
                <FaShieldAlt className="verify-icon" />
                <h2>Verify Your Mobile</h2>
                <p>We've sent a 6-digit OTP to:</p>
                <strong className="phone-display">🇮🇳 {phoneNumber}</strong>
                <small>Please wait up to 3 minutes for the OTP to arrive</small>
              </div>

              <form onSubmit={handleVerifyCode} className="phone-form">
                <div className="form-group">
                  <label>6-Digit Verification Code</label>
                  <input
                    type="text"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="Enter 6-digit OTP"
                    maxLength="6"
                    className="code-input"
                    required
                    autoComplete="one-time-code"
                  />
                  <div className="code-length-indicator">
                    {verificationCode.length}/6 digits
                  </div>
                </div>

                {error && <div className="error-message">{error}</div>}

                <div className="button-group">
                  <button 
                    type="submit" 
                    disabled={loading || verificationCode.length !== 6} 
                    className="btn-primary"
                  >
                    {loading ? 'Verifying...' : 'Verify & Link Mobile'}
                  </button>
                  
                  <button 
                    type="button" 
                    onClick={() => {
                      setStep(1);
                      setVerificationCode('');
                      setError('');
                      setConfirmation(null);
                    }} 
                    className="btn-secondary"
                  >
                    Change Mobile Number
                  </button>
                </div>
              </form>

              <div className="resend-section">
                <p>Didn't receive the OTP?</p>
                <div className="resend-actions">
                  <button 
                    onClick={handleResendCode} 
                    className="resend-btn"
                    disabled={loading}
                  >
                    {loading ? 'Resending...' : 'Resend OTP'}
                  </button>
                  <small>You can resend after 30 seconds</small>
                </div>
              </div>

              <div className="troubleshooting">
                <details>
                  <summary>Troubleshooting: OTP not received?</summary>
                  <ul>
                    <li>Check if your number has DND enabled - disable it temporarily</li>
                    <li>Switch between Wi-Fi and mobile data</li>
                    <li>Try with a different mobile network if available</li>
                    <li>Clear your browser cache and try again</li>
                    <li>Contact customer support if issues persist</li>
                  </ul>
                </details>
              </div>
            </div>
          )}

          {/* reCAPTCHA container - required for Firebase phone auth */}
          <div id="recaptcha-container"></div>
        </div>
      </div>
    </div>
  );
};

export default LinkPhone;
