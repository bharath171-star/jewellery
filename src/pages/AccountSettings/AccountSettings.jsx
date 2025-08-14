import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  FaUser, 
  FaPhone, 
  FaLock, 
  FaShieldAlt,    // ✅ Fixed: Using FaShieldAlt instead of FaShield
  FaTrash, 
  FaSave,
  FaEye,
  FaEyeSlash
} from 'react-icons/fa';
import './AccountSettings.css';

const AccountSettings = () => {
  const { 
    currentUser, 
    updateUserEmail, 
    updateUserPassword, 
    reauthenticate,
    getUserProfile,
    updateUserProfile,
    hasLinkedPhoneNumber,
    logout
  } = useAuth();
  
  const navigate = useNavigate();
  
  // State management
  const [profile, setProfile] = useState(null);
  const [phoneLinked, setPhoneLinked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('profile');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  });

  // Form states
  const [profileForm, setProfileForm] = useState({
    displayName: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'India'
  });

  const [emailForm, setEmailForm] = useState({
    newEmail: '',
    currentPassword: ''
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Load user profile on component mount
  useEffect(() => {
    const loadProfile = async () => {
      if (currentUser) {
        try {
          const profileData = await getUserProfile();
          if (profileData) {
            setProfile(profileData);
            setProfileForm({
              displayName: profileData.displayName || '',
              firstName: profileData.firstName || '',
              lastName: profileData.lastName || '',
              address: profileData.address || '',
              city: profileData.city || '',
              state: profileData.state || '',
              zipCode: profileData.zipCode || '',
              country: profileData.country || 'India'
            });
          }
          
          const phoneStatus = await hasLinkedPhoneNumber();
          setPhoneLinked(phoneStatus);
        } catch (error) {
          console.error('Error loading profile:', error);
          setMessage('Error loading profile data');
          setIsError(true);
        }
      }
      setLoading(false);
    };

    loadProfile();
  }, [currentUser, getUserProfile, hasLinkedPhoneNumber]);

  // Show message with auto-hide
  const showMessage = (msg, isErr = false) => {
    setMessage(msg);
    setIsError(isErr);
    setTimeout(() => setMessage(''), 5000);
  };

  // Handle profile update
  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const result = await updateUserProfile(profileForm);
      if (result.success) {
        showMessage('Profile updated successfully!', false);
        // Refresh profile data
        const updatedProfile = await getUserProfile();
        setProfile(updatedProfile);
      } else {
        showMessage(result.error || 'Failed to update profile', true);
      }
    } catch (error) {
      console.error('Profile update error:', error);
      showMessage('Failed to update profile', true);
    }
    
    setLoading(false);
  };

  // Handle email update
  const handleEmailUpdate = async (e) => {
    e.preventDefault();
    
    if (!emailForm.newEmail || !emailForm.currentPassword) {
      showMessage('Please fill in all required fields', true);
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      // Reauthenticate first
      await reauthenticate(emailForm.currentPassword);
      
      // Update email
      await updateUserEmail(emailForm.newEmail);
      
      showMessage('Email updated successfully!', false);
      setEmailForm({ newEmail: '', currentPassword: '' });
    } catch (error) {
      console.error('Email update error:', error);
      if (error.code === 'auth/wrong-password') {
        showMessage('Current password is incorrect', true);
      } else if (error.code === 'auth/email-already-in-use') {
        showMessage('This email is already in use by another account', true);
      } else {
        showMessage('Failed to update email: ' + error.message, true);
      }
    }
    
    setLoading(false);
  };

  // Handle password update
  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    
    if (!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
      showMessage('Please fill in all password fields', true);
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showMessage('New passwords do not match', true);
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      showMessage('Password must be at least 6 characters long', true);
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      // Reauthenticate first
      await reauthenticate(passwordForm.currentPassword);
      
      // Update password
      await updateUserPassword(passwordForm.newPassword);
      
      showMessage('Password updated successfully!', false);
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      console.error('Password update error:', error);
      if (error.code === 'auth/wrong-password') {
        showMessage('Current password is incorrect', true);
      } else if (error.code === 'auth/weak-password') {
        showMessage('Password is too weak. Please choose a stronger password.', true);
      } else {
        showMessage('Failed to update password: ' + error.message, true);
      }
    }
    
    setLoading(false);
  };

  // Handle account deletion (placeholder)
  const handleDeleteAccount = async () => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete your account? This action cannot be undone and will permanently remove all your data, orders, and wishlist items.'
    );
    
    if (confirmDelete) {
      const doubleConfirm = window.prompt(
        'Type "DELETE" to confirm account deletion:'
      );
      
      if (doubleConfirm === 'DELETE') {
        showMessage('Account deletion feature will be available soon. Please contact support for now.', true);
      } else {
        showMessage('Account deletion cancelled', false);
      }
    }
  };

  // Toggle password visibility
  const togglePasswordVisibility = (field) => {
    setShowPasswords(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };

  if (loading && !profile) {
    return (
      <div className="account-settings-loading">
        <div className="loading-spinner"></div>
        <p>Loading account settings...</p>
      </div>
    );
  }

  return (
    <div className="account-settings-page">
      <div className="container">
        <div className="settings-header">
          <h1>Account Settings</h1>
          <p>Manage your LumiBella account preferences and security</p>
        </div>

        <div className="settings-content">
          {/* Settings Navigation */}
          <div className="settings-nav">
            <button 
              className={`nav-tab ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <FaUser />
              Profile
            </button>
            
            <button 
              className={`nav-tab ${activeTab === 'security' ? 'active' : ''}`}
              onClick={() => setActiveTab('security')}
            >
              <FaShieldAlt /> {/* ✅ Fixed: Using FaShieldAlt */}
              Security
            </button>
            
            <button 
              className={`nav-tab ${activeTab === 'phone' ? 'active' : ''}`}
              onClick={() => setActiveTab('phone')}
            >
              <FaPhone />
              Phone Settings
            </button>
          </div>

          {/* Settings Panels */}
          <div className="settings-panel">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="profile-settings">
                <h2>Profile Information</h2>
                <form onSubmit={handleProfileUpdate} className="settings-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label>First Name</label>
                      <input
                        type="text"
                        value={profileForm.firstName}
                        onChange={(e) => setProfileForm({...profileForm, firstName: e.target.value})}
                        className="form-control"
                        placeholder="Enter your first name"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Last Name</label>
                      <input
                        type="text"
                        value={profileForm.lastName}
                        onChange={(e) => setProfileForm({...profileForm, lastName: e.target.value})}
                        className="form-control"
                        placeholder="Enter your last name"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Display Name</label>
                    <input
                      type="text"
                      value={profileForm.displayName}
                      onChange={(e) => setProfileForm({...profileForm, displayName: e.target.value})}
                      className="form-control"
                      placeholder="How should we display your name?"
                    />
                  </div>

                  <div className="form-group">
                    <label>Address</label>
                    <input
                      type="text"
                      value={profileForm.address}
                      onChange={(e) => setProfileForm({...profileForm, address: e.target.value})}
                      className="form-control"
                      placeholder="Enter your address"
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>City</label>
                      <input
                        type="text"
                        value={profileForm.city}
                        onChange={(e) => setProfileForm({...profileForm, city: e.target.value})}
                        className="form-control"
                        placeholder="Enter your city"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>State</label>
                      <input
                        type="text"
                        value={profileForm.state}
                        onChange={(e) => setProfileForm({...profileForm, state: e.target.value})}
                        className="form-control"
                        placeholder="Enter your state"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>ZIP Code</label>
                      <input
                        type="text"
                        value={profileForm.zipCode}
                        onChange={(e) => setProfileForm({...profileForm, zipCode: e.target.value})}
                        className="form-control"
                        placeholder="Enter ZIP code"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Country</label>
                    <select
                      value={profileForm.country}
                      onChange={(e) => setProfileForm({...profileForm, country: e.target.value})}
                      className="form-control"
                    >
                      <option value="India">India</option>
                      <option value="USA">United States</option>
                      <option value="Canada">Canada</option>
                      <option value="UK">United Kingdom</option>
                      <option value="Australia">Australia</option>
                    </select>
                  </div>

                  <button type="submit" className="btn-primary" disabled={loading}>
                    <FaSave />
                    {loading ? 'Saving...' : 'Save Profile'}
                  </button>
                </form>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div className="security-settings">
                <div className="security-section">
                  <h2>Change Email</h2>
                  <p className="current-info">Current email: <strong>{currentUser?.email}</strong></p>
                  
                  <form onSubmit={handleEmailUpdate} className="settings-form">
                    <div className="form-group">
                      <label>New Email</label>
                      <input
                        type="email"
                        value={emailForm.newEmail}
                        onChange={(e) => setEmailForm({...emailForm, newEmail: e.target.value})}
                        className="form-control"
                        placeholder="Enter new email address"
                        required
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Current Password</label>
                      <div className="password-input-wrapper">
                        <input
                          type={showPasswords.current ? 'text' : 'password'}
                          value={emailForm.currentPassword}
                          onChange={(e) => setEmailForm({...emailForm, currentPassword: e.target.value})}
                          className="form-control"
                          placeholder="Enter your current password"
                          required
                        />
                        <button
                          type="button"
                          className="password-toggle"
                          onClick={() => togglePasswordVisibility('current')}
                        >
                          {showPasswords.current ? <FaEyeSlash /> : <FaEye />}
                        </button>
                      </div>
                    </div>
                    
                    <button type="submit" className="btn-primary" disabled={loading}>
                      {loading ? 'Updating...' : 'Update Email'}
                    </button>
                  </form>
                </div>

                <div className="security-section">
                  <h2>Change Password</h2>
                  
                  <form onSubmit={handlePasswordUpdate} className="settings-form">
                    <div className="form-group">
                      <label>Current Password</label>
                      <div className="password-input-wrapper">
                        <input
                          type={showPasswords.current ? 'text' : 'password'}
                          value={passwordForm.currentPassword}
                          onChange={(e) => setPasswordForm({...passwordForm, currentPassword: e.target.value})}
                          className="form-control"
                          placeholder="Enter your current password"
                          required
                        />
                        <button
                          type="button"
                          className="password-toggle"
                          onClick={() => togglePasswordVisibility('current')}
                        >
                          {showPasswords.current ? <FaEyeSlash /> : <FaEye />}
                        </button>
                      </div>
                    </div>
                    
                    <div className="form-group">
                      <label>New Password</label>
                      <div className="password-input-wrapper">
                        <input
                          type={showPasswords.new ? 'text' : 'password'}
                          value={passwordForm.newPassword}
                          onChange={(e) => setPasswordForm({...passwordForm, newPassword: e.target.value})}
                          className="form-control"
                          placeholder="Enter new password (min 6 characters)"
                          required
                        />
                        <button
                          type="button"
                          className="password-toggle"
                          onClick={() => togglePasswordVisibility('new')}
                        >
                          {showPasswords.new ? <FaEyeSlash /> : <FaEye />}
                        </button>
                      </div>
                    </div>
                    
                    <div className="form-group">
                      <label>Confirm New Password</label>
                      <div className="password-input-wrapper">
                        <input
                          type={showPasswords.confirm ? 'text' : 'password'}
                          value={passwordForm.confirmPassword}
                          onChange={(e) => setPasswordForm({...passwordForm, confirmPassword: e.target.value})}
                          className="form-control"
                          placeholder="Confirm your new password"
                          required
                        />
                        <button
                          type="button"
                          className="password-toggle"
                          onClick={() => togglePasswordVisibility('confirm')}
                        >
                          {showPasswords.confirm ? <FaEyeSlash /> : <FaEye />}
                        </button>
                      </div>
                    </div>
                    
                    <button type="submit" className="btn-primary" disabled={loading}>
                      <FaLock />
                      {loading ? 'Updating...' : 'Update Password'}
                    </button>
                  </form>
                </div>

                <div className="danger-zone">
                  <h2>Danger Zone</h2>
                  <p>Once you delete your account, there is no going back. Please be certain.</p>
                  <p><strong>This will permanently delete:</strong></p>
                  <ul>
                    <li>Your profile and personal information</li>
                    <li>Order history and purchase records</li>
                    <li>Wishlist and saved items</li>
                    <li>All account data and preferences</li>
                  </ul>
                  <button className="btn-danger" onClick={handleDeleteAccount}>
                    <FaTrash />
                    Delete Account
                  </button>
                </div>
              </div>
            )}

            {/* Phone Tab */}
            {activeTab === 'phone' && (
              <div className="phone-settings">
                <h2>Phone Settings</h2>
                
                <div className="phone-status">
                  {phoneLinked ? (
                    <div className="status-card verified">
                      <h3>✓ Phone Number Verified</h3>
                      <p>Your phone number is linked and verified for OTP password reset.</p>
                      <p><strong>Number:</strong> {profile?.phoneNumber}</p>
                      <p className="linked-date">
                        <strong>Verified on:</strong> {profile?.verifiedAt ? 
                          new Date(profile.verifiedAt.seconds * 1000).toLocaleDateString() : 
                          'Recently'
                        }
                      </p>
                    </div>
                  ) : (
                    <div className="status-card unverified">
                      <h3>⚠ Phone Number Not Linked</h3>
                      <p>Link your phone number to enable OTP-based password reset for enhanced security.</p>
                      <button 
                        className="btn-primary"
                        onClick={() => navigate('/link-phone')}
                      >
                        <FaPhone />
                        Link Phone Number
                      </button>
                    </div>
                  )}
                </div>

                <div className="phone-features">
                  <h3>Phone Security Features</h3>
                  <div className="features-grid">
                    <div className="feature-item">
                      <span className="feature-icon">🔐</span>
                      <div>
                        <h4>OTP Password Reset</h4>
                        <p>Reset your password using SMS verification</p>
                      </div>
                    </div>
                    
                    <div className="feature-item">
                      <span className="feature-icon">🛡️</span>
                      <div>
                        <h4>Enhanced Security</h4>
                        <p>Two-factor authentication for your account</p>
                      </div>
                    </div>
                    
                    <div className="feature-item">
                      <span className="feature-icon">📱</span>
                      <div>
                        <h4>Mobile Verification</h4>
                        <p>Instant SMS notifications for security events</p>
                      </div>
                    </div>
                    
                    <div className="feature-item">
                      <span className="feature-icon">🔄</span>
                      <div>
                        <h4>Account Recovery</h4>
                        <p>Quick account recovery assistance</p>
                      </div>
                    </div>
                  </div>
                </div>

                {phoneLinked && (
                  <div className="phone-actions">
                    <h3>Phone Management</h3>
                    <p>Need to change your linked phone number? Contact our support team for assistance.</p>
                    <button className="btn-secondary" onClick={() => navigate('/contact')}>
                      Contact Support
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Message Display */}
        {message && (
          <div className={`message ${isError ? 'error' : 'success'}`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

export default AccountSettings;
