import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { Link } from 'react-router-dom';
import { FaUser, FaEnvelope, FaPhone, FaEdit, FaCog, FaHistory, FaHeart } from 'react-icons/fa';
import './Profile.css';

const Profile = () => {
  const { currentUser, getUserProfile, updateUserProfile } = useAuth();
  const { wishlistItems } = useCart();
  const [profile, setProfile] = useState(null);
  const [orderCount, setOrderCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [profileLoading, setProfileLoading] = useState(false);
  const [error, setError] = useState('');

  // Calculate profile completion percentage
  const calculateProfileCompletion = (profile) => {
    if (!profile) return 0;
    
    const fields = ['firstName', 'lastName', 'phoneNumber'];
    const completedFields = fields.filter(field => profile[field] && profile[field].trim() !== '');
    
    return Math.round((completedFields.length / fields.length) * 100);
  };

  // Enhanced error handling
  const getErrorMessage = (error) => {
    if (error.code === 'permission-denied') {
      return 'You do not have permission to access this profile data.';
    }
    if (error.code === 'network-error') {
      return 'Network error. Please check your internet connection.';
    }
    return 'Failed to load profile data. Please try again.';
  };

  // Fetch order count from Firestore
  const fetchOrderCount = async () => {
    if (!currentUser) {
      setOrderCount(0);
      return;
    }

    try {
      const ordersQuery = query(
        collection(db, 'orders'),
        where('userId', '==', currentUser.uid)
      );
      const querySnapshot = await getDocs(ordersQuery);
      setOrderCount(querySnapshot.size);
    } catch (error) {
      console.error('Error fetching order count:', error);
      setOrderCount(0); // Set to 0 if there's an error
    }
  };

  // Refresh profile function
  const refreshProfile = async () => {
    setProfileLoading(true);
    try {
      const profileData = await getUserProfile();
      setProfile(profileData || {
        email: currentUser.email,
        firstName: '',
        lastName: '',
        profileComplete: false
      });
      
      // Also refresh order count
      await fetchOrderCount();
      
      setError('');
    } catch (err) {
      setError(getErrorMessage(err));
      console.error('Profile refresh error:', err);
    } finally {
      setProfileLoading(false);
    }
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        if (currentUser) {
          // Fetch profile data
          const profileData = await getUserProfile();
          setProfile(profileData || {
            email: currentUser.email,
            firstName: '',
            lastName: '',
            profileComplete: false
          });

          // Fetch order count
          await fetchOrderCount();
        }
      } catch (err) {
        setError(getErrorMessage(err));
        console.error('Profile loading error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [currentUser, getUserProfile]);

  if (loading) {
    return (
      <div className="profile-page">
        <div className="container">
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Loading your profile...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="profile-page">
        <div className="container">
          <div className="error-message">
            <p>❌ {error}</p>
            <button onClick={refreshProfile} disabled={profileLoading}>
              {profileLoading ? 'Refreshing...' : 'Try Again'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const completionPercentage = calculateProfileCompletion(profile);

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-header">
          <div className="header-content">
            <div className="profile-avatar">
              <FaUser className="avatar-icon" />
            </div>
            <div className="header-text">
              <h1>My Profile</h1>
              <p>Manage your account settings and preferences</p>
            </div>
          </div>
        </div>

        <div className="profile-content">
          {/* Account Overview Stats Card */}
          <div className="profile-card">
            <div className="card-header">
              <h2>Account Overview</h2>
            </div>
            
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-number">{orderCount}</div>
                <div className="stat-label">Orders Placed</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{wishlistItems?.length || 0}</div>
                <div className="stat-label">Wishlist Items</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{completionPercentage}%</div>
                <div className="stat-label">Profile Complete</div>
              </div>
            </div>

            {/* Profile Completion Progress */}
            <div className="profile-completion">
              <div className="completion-header">
                <span>Profile Completion: {completionPercentage}%</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${completionPercentage}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Account Information Card */}
          <div className="profile-card">
            <div className="card-header">
              <h2>Account Information</h2>
              <Link to="/account-settings" className="edit-btn">
                <FaEdit /> Edit
              </Link>
            </div>
            
            <div className="profile-info">
              <div className="info-item">
                <div className="info-label">
                  <FaEnvelope className="info-icon" />
                  <label>Email Address</label>
                </div>
                <span className="info-value">{currentUser?.email}</span>
              </div>
              
              <div className="info-item">
                <div className="info-label">
                  <FaUser className="info-icon" />
                  <label>Full Name</label>
                </div>
                <span className="info-value">
                  {profile?.firstName || profile?.lastName 
                    ? `${profile.firstName || ''} ${profile.lastName || ''}`.trim()
                    : 'Not provided'
                  }
                </span>
              </div>

              <div className="info-item">
                <div className="info-label">
                  <FaPhone className="info-icon" />
                  <label>Phone Number</label>
                </div>
                <span className="info-value">
                  {profile?.phoneNumber || 'Not provided'}
                </span>
              </div>

              <div className="info-item">
                <div className="info-label">
                  <label>Account Status</label>
                </div>
                <span className={`status-badge ${profile?.profileComplete ? 'complete' : 'incomplete'}`}>
                  {profile?.profileComplete ? '✓ Complete' : '⚠ Incomplete'}
                </span>
              </div>

              <div className="info-item">
                <div className="info-label">
                  <label>Member Since</label>
                </div>
                <span className="info-value">
                  {profile?.createdAt?.toDate?.()?.toLocaleDateString('en-IN', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  }) || 'N/A'}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Actions Card */}
          <div className="profile-card">
            <div className="card-header">
              <h2>Quick Actions</h2>
            </div>
            
            <div className="quick-actions">
              <Link to="/account-settings" className="action-btn primary">
                <FaCog className="btn-icon" />
                <div className="btn-content">
                  <span className="btn-title">Account Settings</span>
                  <span className="btn-desc">Update your personal information</span>
                </div>
              </Link>
              
              <Link to="/order-history" className="action-btn secondary">
                <FaHistory className="btn-icon" />
                <div className="btn-content">
                  <span className="btn-title">Order History</span>
                  <span className="btn-desc">
                    {orderCount > 0 
                      ? `View your ${orderCount} order${orderCount !== 1 ? 's' : ''}` 
                      : 'No orders placed yet'
                    }
                  </span>
                </div>
              </Link>
              
              <Link to="/wishlist" className="action-btn secondary">
                <FaHeart className="btn-icon" />
                <div className="btn-content">
                  <span className="btn-title">My Wishlist</span>
                  <span className="btn-desc">
                    {wishlistItems?.length > 0 
                      ? `${wishlistItems.length} item${wishlistItems.length !== 1 ? 's' : ''} saved`
                      : 'Save your favorite items'
                    }
                  </span>
                </div>
              </Link>
            </div>
          </div>

          {/* Conditional Cards Based on User Activity */}
          {orderCount === 0 && (
            <div className="profile-card shopping-encouragement">
              <div className="card-header">
                <h2>Start Your Jewelry Journey</h2>
              </div>
              <p>You haven't placed any orders yet. Explore our beautiful jewelry collection!</p>
              <div className="encouragement-actions">
                <Link to="/products" className="btn-primary">
                  Browse Jewelry
                </Link>
                <Link to="/wishlist" className="btn-secondary">
                  View Wishlist ({wishlistItems?.length || 0})
                </Link>
              </div>
            </div>
          )}

          {/* Profile Completion Card */}
          {!profile?.profileComplete && (
            <div className="profile-card incomplete-warning">
              <div className="card-header">
                <h2>Complete Your Profile</h2>
              </div>
              <p>Complete your profile to get the best experience from LumiBella Fashion.</p>
              <div className="completion-benefits">
                <ul>
                  <li>✓ Faster checkout process</li>
                  <li>✓ Personalized recommendations</li>
                  <li>✓ Order tracking notifications</li>
                  <li>✓ Exclusive member offers</li>
                </ul>
              </div>
              <Link to="/account-settings" className="complete-profile-btn">
                Complete Profile ({100 - completionPercentage}% remaining)
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
