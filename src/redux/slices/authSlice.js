// src/redux/slices/authSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile
} from 'firebase/auth'
import { doc, setDoc, getDoc } from 'firebase/firestore'
import { auth, db } from '../../firebase/config'

// Thunks
export const registerUser = createAsyncThunk(
  'auth/register',
  async ({ email, password, name }, { rejectWithValue }) => {
    try {
      const { user } = await createUserWithEmailAndPassword(auth, email, password)
      await updateProfile(user, { displayName: name })
      
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email: user.email,
        displayName: name,
        role: 'customer',
        isActive: true,
        createdAt: new Date().toISOString()
      })
      
      return { uid: user.uid, email: user.email, displayName: name, role: 'customer' }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const registerAdmin = createAsyncThunk(
  'auth/registerAdmin',
  async ({ email, password, name, adminSecret }, { rejectWithValue }) => {
    try {
      const ADMIN_SECRET = 'strangerthingsiseleven'
      
      if (adminSecret !== ADMIN_SECRET) {
        return rejectWithValue('Invalid admin secret key')
      }

      const { user } = await createUserWithEmailAndPassword(auth, email, password)
      await updateProfile(user, { displayName: name })
      
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email: user.email,
        displayName: name,
        role: 'admin',
        isActive: true,
        createdAt: new Date().toISOString(),
        isAdmin: true
      })
      
      return { 
        uid: user.uid, 
        email: user.email, 
        displayName: name, 
        role: 'admin' 
      }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const { user } = await signInWithEmailAndPassword(auth, email, password)
      const userDoc = await getDoc(doc(db, 'users', user.uid))
      const userData = userDoc.data()
      
      return {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        role: userData?.role || 'customer'
      }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const googleSignIn = createAsyncThunk(
  'auth/google',
  async (_, { rejectWithValue }) => {
    try {
      const provider = new GoogleAuthProvider()
      const { user } = await signInWithPopup(auth, provider)
      
      const userRef = doc(db, 'users', user.uid)
      const userSnap = await getDoc(userRef)
      
      if (!userSnap.exists()) {
        await setDoc(userRef, {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          photoURL: user.photoURL,
          role: 'customer',
          isActive: true,
          createdAt: new Date().toISOString()
        })
      }
      
      const userData = userSnap.exists() ? userSnap.data() : { role: 'customer' }
      
      return {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        role: userData.role
      }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async () => {
    await signOut(auth)
  }
)

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    isAuthenticated: false,
    isAdmin: false,
    loading: false,
    error: null
  },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload
      state.isAuthenticated = !!action.payload
      state.isAdmin = action.payload?.role === 'admin'
    },
    clearError: (state) => {
      state.error = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload
        state.isAuthenticated = true
        state.isAdmin = false
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      .addCase(registerAdmin.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(registerAdmin.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload
        state.isAuthenticated = true
        state.isAdmin = true
      })
      .addCase(registerAdmin.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      .addCase(loginUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload
        state.isAuthenticated = true
        state.isAdmin = action.payload.role === 'admin'
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      .addCase(googleSignIn.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(googleSignIn.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload
        state.isAuthenticated = true
        state.isAdmin = action.payload.role === 'admin'
      })
      .addCase(googleSignIn.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      .addCase(logoutUser.pending, (state) => {
        state.loading = true
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null
        state.isAuthenticated = false
        state.isAdmin = false
        state.loading = false
        state.error = null
      })
      .addCase(logoutUser.rejected, (state) => {
        state.loading = false
      })
  }
})

export const { setUser, clearError } = authSlice.actions
export default authSlice.reducer