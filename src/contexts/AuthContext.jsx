import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
  updatePassword,
  updateEmail,
  reauthenticateWithCredential,
  EmailAuthProvider,
  // NEW: Phone authentication imports
  linkWithPhoneNumber,
  RecaptchaVerifier,
  PhoneAuthProvider,
  linkWithCredential,
  unlink
} from 'firebase/auth';
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ EXISTING FUNCTIONS - NO CHANGES
  function signup(email, password) {
    return createUserWithEmailAndPassword(auth, email, password);
  }

  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  function logout() {
    return signOut(auth);
  }

  function resetPassword(email) {
    return sendPasswordResetEmail(auth, email);
  }

  function updateUserPassword(newPassword) {
    return updatePassword(currentUser, newPassword);
  }

  function updateUserEmail(newEmail) {
    return updateEmail(currentUser, newEmail);
  }

  function reauthenticate(password) {
    const credential = EmailAuthProvider.credential(currentUser.email, password);
    return reauthenticateWithCredential(currentUser, credential);
  }

  // ✅ EXISTING PROFILE FUNCTIONS - NO CHANGES
  async function updateUserProfile(profileData) {
    try {
      if (!currentUser) {
        throw new Error('No user is currently signed in');
      }

      await setDoc(doc(db, 'users', currentUser.uid), {
        ...profileData,
        uid: currentUser.uid,
        updatedAt: new Date()
      }, { merge: true });

      return {
        success: true,
        message: 'Profile updated successfully'
      };
    } catch (error) {
      console.error('Error updating user profile:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  async function getUserProfile() {
    try {
      if (!currentUser) return null;

      const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
      if (userDoc.exists()) {
        return userDoc.data();
      }
      return null;
    } catch (error) {
      console.error('Error getting user profile:', error);
      return null;
    }
  }

  // 🆕 NEW MOBILE PHONE FUNCTIONS

  // Check if user has linked and verified phone number
  async function hasLinkedPhoneNumber() {
    try {
      if (!currentUser) return false;
      
      const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
      if (userDoc.exists()) {
        const userData = userDoc.data();
        return !!(userData.phoneNumber && userData.phoneVerified);
      }
      return false;
    } catch (error) {
      console.error('Error checking phone number status:', error);
      return false;
    }
  }

  // Setup reCAPTCHA for phone verification
  function setupRecaptcha(containerId = 'recaptcha-container') {
    try {
      // Clean up existing verifier
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.clear();
      }

      window.recaptchaVerifier = new RecaptchaVerifier(containerId, {
        size: 'invisible',
        callback: (response) => {
          console.log('reCAPTCHA solved, can proceed with phone verification');
        },
        'expired-callback': () => {
          console.log('reCAPTCHA expired, user needs to solve it again');
        }
      }, auth);
      
      return window.recaptchaVerifier;
    } catch (error) {
      console.error('Error setting up reCAPTCHA:', error);
      throw error;
    }
  }

  // Link phone number to user account
  async function linkPhoneNumber(phoneNumber) {
    try {
      if (!currentUser) {
        throw new Error('No user is currently signed in');
      }

      // Validate phone number format
      if (!phoneNumber.startsWith('+')) {
        throw new Error('Phone number must include country code (e.g., +91)');
      }

      const recaptchaVerifier = setupRecaptcha();
      const confirmation = await linkWithPhoneNumber(currentUser, phoneNumber, recaptchaVerifier);
      
      return {
        success: true,
        confirmation: confirmation,
        phoneNumber: phoneNumber,
        message: 'Verification code sent to your phone number'
      };
    } catch (error) {
      console.error('Error linking phone number:', error);
      
      // Clean up reCAPTCHA on error
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.clear();
        window.recaptchaVerifier = null;
      }
      
      let errorMessage = 'Failed to send verification code';
      
      if (error.code === 'auth/invalid-phone-number') {
        errorMessage = 'Invalid phone number format. Please include country code.';
      } else if (error.code === 'auth/too-many-requests') {
        errorMessage = 'Too many attempts. Please try again later.';
      } else if (error.code === 'auth/credential-already-in-use') {
        errorMessage = 'This phone number is already linked to another account.';
      }
      
      return {
        success: false,
        error: errorMessage
      };
    }
  }

  // Verify phone code and complete linking
  async function verifyPhoneCode(confirmation, code) {
    try {
      if (!confirmation || !code) {
        throw new Error('Invalid confirmation object or verification code');
      }

      const credential = PhoneAuthProvider.credential(confirmation.verificationId, code);
      await linkWithCredential(currentUser, credential);
      
      // Extract phone number from confirmation or get from Firebase
      const phoneNumber = confirmation.phoneNumber || 'Verified';
      
      // Update user profile with phone verification status
      await updateUserProfile({
        phoneNumber: phoneNumber,
        phoneVerified: true,
        verifiedAt: new Date(),
        phoneLinkedAt: new Date()
      });
      
      // Clean up reCAPTCHA
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.clear();
        window.recaptchaVerifier = null;
      }
      
      return {
        success: true,
        message: 'Phone number linked and verified successfully'
      };
    } catch (error) {
      console.error('Error verifying phone code:', error);
      
      let errorMessage = 'Invalid verification code';
      
      if (error.code === 'auth/invalid-verification-code') {
        errorMessage = 'Invalid verification code. Please check and try again.';
      } else if (error.code === 'auth/code-expired') {
        errorMessage = 'Verification code has expired. Please request a new one.';
      } else if (error.code === 'auth/credential-already-in-use') {
        errorMessage = 'This phone number is already linked to another account.';
      }
      
      return {
        success: false,
        error: errorMessage
      };
    }
  }

  // Unlink phone number from account
  async function unlinkPhoneNumber() {
    try {
      if (!currentUser) {
        throw new Error('No user is currently signed in');
      }

      // Check if phone is linked
      const phoneLinked = await hasLinkedPhoneNumber();
      if (!phoneLinked) {
        throw new Error('No phone number is currently linked to this account');
      }

      // Unlink from Firebase Auth
      await unlink(currentUser, PhoneAuthProvider.PROVIDER_ID);
      
      // Update user profile to remove phone verification status
      await updateUserProfile({
        phoneNumber: null,
        phoneVerified: false,
        verifiedAt: null,
        phoneLinkedAt: null,
        phoneUnlinkedAt: new Date()
      });
      
      return {
        success: true,
        message: 'Phone number unlinked successfully'
      };
    } catch (error) {
      console.error('Error unlinking phone number:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Get user's linked phone number
  async function getLinkedPhoneNumber() {
    try {
      if (!currentUser) return null;
      
      const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
      if (userDoc.exists()) {
        const userData = userDoc.data();
        return userData.phoneVerified ? userData.phoneNumber : null;
      }
      return null;
    } catch (error) {
      console.error('Error getting linked phone number:', error);
      return null;
    }
  }

  // Send OTP for password reset via phone
  async function sendPasswordResetOTP(phoneNumber) {
    try {
      const recaptchaVerifier = setupRecaptcha('password-reset-recaptcha');
      
      // This would typically use your backend to send OTP
      // For now, we'll simulate the process
      const confirmation = await linkWithPhoneNumber(currentUser, phoneNumber, recaptchaVerifier);
      
      return {
        success: true,
        confirmation: confirmation,
        message: 'Password reset OTP sent to your phone'
      };
    } catch (error) {
      console.error('Error sending password reset OTP:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Resend verification code
  async function resendVerificationCode(phoneNumber) {
    try {
      return await linkPhoneNumber(phoneNumber);
    } catch (error) {
      console.error('Error resending verification code:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  // ✅ EXISTING USER STATE EFFECT - NO CHANGES
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          if (!userDoc.exists()) {
            await setDoc(doc(db, 'users', user.uid), {
              uid: user.uid,
              email: user.email,
              createdAt: new Date(),
              updatedAt: new Date(),
              profileComplete: false,
              phoneVerified: false
            });
          }
        } catch (error) {
          console.error('Error checking/creating user document:', error);
        }
      }
      
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // Cleanup function for component unmount
  useEffect(() => {
    return () => {
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.clear();
        window.recaptchaVerifier = null;
      }
    };
  }, []);

  const value = {
    // ✅ EXISTING FUNCTIONS - ALL PRESERVED
    currentUser,
    signup,
    login,
    logout,
    resetPassword,
    updateUserPassword,
    updateUserEmail,
    reauthenticate,
    updateUserProfile,
    getUserProfile,
    
    // 🆕 NEW MOBILE PHONE FUNCTIONS
    hasLinkedPhoneNumber,
    linkPhoneNumber,
    verifyPhoneCode,
    unlinkPhoneNumber,
    getLinkedPhoneNumber,
    sendPasswordResetOTP,
    resendVerificationCode,
    setupRecaptcha
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
