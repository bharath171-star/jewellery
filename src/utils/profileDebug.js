import { doc, getDoc, setDoc, updateDoc, deleteDoc } from 'firebase/firestore'
import { db, auth } from '../firebase/config'

// Debug utility to check and fix profile issues
export const debugUserProfile = async () => {
  const user = auth.currentUser
  if (!user) {
    console.log('❌ No user signed in')
    return
  }

  try {
    console.log('🔍 === PROFILE DEBUG STARTED ===')
    console.log('👤 User UID:', user.uid)
    console.log('📧 User Email:', user.email)
    console.log('⏰ User Created:', user.metadata.creationTime)
    console.log('🔐 Email Verified:', user.emailVerified)
    
    // Check if profile exists
    const userDoc = await getDoc(doc(db, 'users', user.uid))
    
    if (userDoc.exists()) {
      const profileData = userDoc.data()
      console.log('✅ Profile EXISTS in Firestore:')
      console.log('📋 Profile Data:', profileData)
      
      // Check profile completeness
      const requiredFields = ['firstName', 'lastName', 'email', 'phoneNumber']
      const missingFields = requiredFields.filter(field => !profileData[field])
      
      if (missingFields.length > 0) {
        console.log('⚠️ Missing required fields:', missingFields)
      } else {
        console.log('✅ Profile is complete')
      }
      
      // Check phone verification
      if (profileData.phoneVerified) {
        console.log('✅ Phone is verified')
      } else {
        console.log('⚠️ Phone is NOT verified')
      }
      
    } else {
      console.log('❌ Profile MISSING from Firestore')
      
      // Create basic profile
      const basicProfile = {
        uid: user.uid,
        email: user.email,
        createdAt: new Date(),
        updatedAt: new Date(),
        profileCreatedBy: 'debugUtility',
        profileComplete: false,
        registrationComplete: false
      }
      
      await setDoc(doc(db, 'users', user.uid), basicProfile)
      console.log('✅ Basic profile created by debug utility')
    }
    
    console.log('🔍 === PROFILE DEBUG COMPLETED ===')
    
  } catch (error) {
    console.error('❌ Debug error:', error)
  }
}

// Fix common profile issues
export const fixProfileIssues = async (profileData = {}) => {
  const user = auth.currentUser
  if (!user) {
    console.log('❌ No user signed in')
    return { success: false, error: 'No user signed in' }
  }

  try {
    console.log('🔧 Fixing profile issues for user:', user.uid)
    
    const userDoc = await getDoc(doc(db, 'users', user.uid))
    
    if (userDoc.exists()) {
      // Update existing profile
      const updateData = {
        uid: user.uid,
        email: user.email,
        updatedAt: new Date(),
        profileFixedAt: new Date(),
        ...profileData
      }
      
      await updateDoc(doc(db, 'users', user.uid), updateData)
      console.log('✅ Profile updated successfully')
      
    } else {
      // Create new profile
      const newProfile = {
        uid: user.uid,
        email: user.email,
        createdAt: new Date(),
        updatedAt: new Date(),
        profileCreatedBy: 'fixUtility',
        profileComplete: false,
        ...profileData
      }
      
      await setDoc(doc(db, 'users', user.uid), newProfile)
      console.log('✅ New profile created successfully')
    }
    
    return { success: true, message: 'Profile fixed successfully' }
    
  } catch (error) {
    console.error('❌ Fix profile error:', error)
    return { success: false, error: error.message }
  }
}

// Delete and recreate profile (nuclear option)
export const recreateProfile = async (profileData) => {
  const user = auth.currentUser
  if (!user) {
    console.log('❌ No user signed in')
    return { success: false, error: 'No user signed in' }
  }

  try {
    console.log('💥 Recreating profile for user:', user.uid)
    
    // Delete existing profile
    await deleteDoc(doc(db, 'users', user.uid))
    console.log('🗑️ Old profile deleted')
    
    // Wait a moment
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Create new profile
    const newProfile = {
      uid: user.uid,
      email: user.email,
      createdAt: new Date(),
      updatedAt: new Date(),
      profileRecreatedAt: new Date(),
      profileRecreatedBy: 'recreateUtility',
      ...profileData
    }
    
    await setDoc(doc(db, 'users', user.uid), newProfile)
    console.log('✅ New profile created successfully')
    
    return { success: true, message: 'Profile recreated successfully' }
    
  } catch (error) {
    console.error('❌ Recreate profile error:', error)
    return { success: false, error: error.message }
  }
}

// Export functions to window for browser console access
if (typeof window !== 'undefined') {
  window.debugUserProfile = debugUserProfile
  window.fixProfileIssues = fixProfileIssues
  window.recreateProfile = recreateProfile
  
  console.log('🔧 Profile debug utilities loaded:')
  console.log('- debugUserProfile() - Check profile status')
  console.log('- fixProfileIssues(data) - Fix profile with optional data')
  console.log('- recreateProfile(data) - Delete and recreate profile')
}
