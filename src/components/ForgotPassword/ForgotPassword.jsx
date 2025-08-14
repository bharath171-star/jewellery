import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { 
  FaEnvelope, 
  FaArrowLeft, 
  FaCheck, 
  FaTimes,
  FaSpinner
} from 'react-icons/fa';
import './ForgotPassword.css';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const { resetPassword } = useAuth();
  
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      setMessage('Please enter a valid email address');
      setIsError(true);
      return;
    }

    setLoading(true);
    setMessage('');
    setIsError(false);

    try {
      await resetPassword(email);
      setMessage('Password reset email sent! Check your inbox and spam folder.');
      setIsError(false);
      setEmailSent(true);
    } catch (error) {
      console.error('Password reset error:', error);
      
      if (error.code === 'auth/user-not-found') {
        setMessage('No account found with this email address');
      } else if (error.code === 'auth/invalid-email') {
        setMessage('Please enter a valid email address');
      } else if (error.code === 'auth/too-many-requests') {
        setMessage('Too many reset attempts. Please try again later.');
      } else {
        setMessage('Failed to send reset email: ' + (error.message || 'Unknown error'));
      }
      setIsError(true);
    }
    
    setLoading(false);
  };

  const handleBackToLogin = () => {
    navigate('/login');
  };

  const handleResendEmail = () => {
    setEmailSent(false);
    setMessage('');
    setIsError(false);
  };

  return (
    <div className="forgot-password-page">
      <div className="forgot-password-container">
        <div className="forgot-password-card">
          <div className="card-header">
            <button 
              className="back-btn"
              onClick={handleBackToLogin}
              type="button"
            >
              <FaArrowLeft />
            </button>
            <h1>Reset Password</h1>
            <p>Enter your email to receive a password reset link</p>
          </div>

          <div className="card-content">
            {!emailSent ? (
              <form onSubmit={handleSubmit} className="reset-form">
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
                    className={`form-control ${isError && !message.includes('sent') ? 'error' : ''}`}
                    disabled={loading}
                    required
                    autoComplete="email"
                  />
                </div>
                
                <button 
                  type="submit" 
                  disabled={loading || !email} 
                  className="btn-primary reset-btn"
                >
                  {loading ? (
                    <>
                      <FaSpinner className="spinner" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <FaEnvelope />
                      Send Reset Link
                    </>
                  )}
                </button>

                <div className="help-text">
                  <p>Remember your password? 
                    <button 
                      type="button"
                      onClick={handleBackToLogin}
                      className="link-btn"
                    >
                      Back to Login
                    </button>
                  </p>
                </div>
              </form>
            ) : (
              <div className="email-sent-state">
                <div className="success-icon">
                  <FaCheck />
                </div>
                <h2>Email Sent!</h2>
                <p>
                  We've sent a password reset link to <strong>{email}</strong>
                </p>
                <div className="email-instructions">
                  <h3>What's next?</h3>
                  <ol>
                    <li>Check your email inbox</li>
                    <li>Look for an email from LumiBella</li>
                    <li>Click the reset link in the email</li>
                    <li>Create your new password</li>
                  </ol>
                </div>
                
                <div className="email-actions">
                  <button 
                    onClick={handleResendEmail}
                    className="btn-secondary"
                  >
                    Send Another Email
                  </button>
                  <button 
                    onClick={handleBackToLogin}
                    className="btn-primary"
                  >
                    Back to Login
                  </button>
                </div>

                <div className="help-note">
                  <p><strong>Didn't receive the email?</strong></p>
                  <ul>
                    <li>Check your spam/junk folder</li>
                    <li>Make sure the email address is correct</li>
                    <li>Wait a few minutes and check again</li>
                    <li>Contact support if issues persist</li>
                  </ul>
                </div>
              </div>
            )}

            {/* Message Display */}
            {message && (
              <div className={`message ${isError ? 'error' : 'success'}`}>
                {isError ? <FaTimes /> : <FaCheck />}
                {message}
              </div>
            )}
          </div>

          {/* Security Note */}
          <div className="security-note">
            <p>
              <strong>Security Note:</strong> For your protection, we'll only send reset links to registered email addresses.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
