import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { FaEnvelope, FaArrowLeft, FaCheck, FaTimes } from 'react-icons/fa'
import './ForgotPassword.css'

const ForgotPassword = () => {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)

  const { resetPassword } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!email || !email.includes('@')) {
      setMessage('Please enter a valid email address')
      setIsError(true)
      return
    }

    setLoading(true)
    setMessage('')
    setIsError(false)

    try {
      await resetPassword(email)
      setMessage('Password reset email sent! Check your inbox and spam folder.')
      setIsError(false)
    } catch (error) {
      if (error.code === 'auth/user-not-found') {
        setMessage('No account found with this email address')
      } else {
        setMessage('Failed to send reset email: ' + error.message)
      }
      setIsError(true)
    }
    
    setLoading(false)
  }

  return (
    <div className="forgot-password-container">
      <div className="forgot-password-card">
        <div className="card-header">
          <h2>Reset Password</h2>
        </div>

        <div className="card-content">
          <form onSubmit={handleSubmit} className="reset-form">
            <p className="form-description">
              Enter your email address and we'll send you a link to reset your password.
            </p>
            
            <div className="form-group">
              <label htmlFor="email">
                <FaEnvelope className="label-icon" />
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="form-control"
                disabled={loading}
                required
              />
            </div>
            
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? (
                <>
                  <div className="loading-spinner"></div>
                  Sending...
                </>
              ) : (
                <>
                  <FaEnvelope />
                  Send Reset Link
                </>
              )}
            </button>
          </form>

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

export default ForgotPassword
