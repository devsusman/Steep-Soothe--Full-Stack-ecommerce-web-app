// src/redux/slices/cartSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc,
  onSnapshot 
} from 'firebase/firestore'
import { db } from '../../firebase/config'

// Fetch cart from Firestore
export const fetchCart = createAsyncThunk(
  'cart/fetchCart',
  async (userId, { rejectWithValue }) => {
    try {
      if (!userId) return { items: [], totalAmount: 0 }
      
      const cartRef = doc(db, 'carts', userId)
      const cartSnap = await getDoc(cartRef)
      
      if (cartSnap.exists()) {
        return cartSnap.data()
      } else {
        return { items: [], totalAmount: 0 }
      }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

// Real-time cart listener
export const subscribeToCart = (userId) => (dispatch) => {
  if (!userId) return () => {}
  
  const cartRef = doc(db, 'carts', userId)
  
  const unsubscribe = onSnapshot(cartRef, (doc) => {
    if (doc.exists()) {
      dispatch(setCart(doc.data()))
    } else {
      dispatch(setCart({ items: [], totalAmount: 0 }))
    }
  })
  
  return unsubscribe
}

export const addToCart = createAsyncThunk(
  'cart/addToCart',
  async ({ userId, product, variant, quantity }, { rejectWithValue }) => {
    try {
      if (!userId) throw new Error('User not logged in')
      
      const cartRef = doc(db, 'carts', userId)
      const cartSnap = await getDoc(cartRef)
      
      const item = {
        productId: product.id,
        name: product.name,
        image: product.images?.[0] || '/placeholder.jpg',
        price: variant ? product.price + variant.priceAdjustment : product.price,
        variant: variant?.label || null,
        quantity: quantity
      }
      
      let newItems
      let totalAmount
      
      if (cartSnap.exists()) {
        const currentItems = cartSnap.data().items || []
        const existingIndex = currentItems.findIndex(
          i => i.productId === item.productId && i.variant === item.variant
        )
        
        if (existingIndex >= 0) {
          newItems = currentItems.map((i, idx) => 
            idx === existingIndex 
              ? { ...i, quantity: i.quantity + quantity }
              : i
          )
        } else {
          newItems = [...currentItems, item]
        }
        
        totalAmount = newItems.reduce((sum, i) => sum + (i.price * i.quantity), 0)
        
        await updateDoc(cartRef, {
          items: newItems,
          totalAmount,
          updatedAt: new Date().toISOString()
        })
      } else {
        newItems = [item]
        totalAmount = item.price * quantity
        
        await setDoc(cartRef, {
          userId,
          items: newItems,
          totalAmount,
          updatedAt: new Date().toISOString()
        })
      }
      
      return { 
        items: newItems, 
        totalAmount,
        success: true 
      }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const removeFromCart = createAsyncThunk(
  'cart/removeFromCart',
  async ({ userId, productId, variant }, { rejectWithValue }) => {
    try {
      const cartRef = doc(db, 'carts', userId)
      const cartSnap = await getDoc(cartRef)
      
      if (!cartSnap.exists()) return { success: false }
      
      const items = cartSnap.data().items
      const newItems = items.filter(
        i => !(i.productId === productId && i.variant === variant)
      )
      
      const totalAmount = newItems.reduce((sum, i) => sum + (i.price * i.quantity), 0)
      
      await updateDoc(cartRef, {
        items: newItems,
        totalAmount,
        updatedAt: new Date().toISOString()
      })
      
      return { 
        items: newItems, 
        totalAmount,
        success: true 
      }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const updateCartQuantity = createAsyncThunk(
  'cart/updateCartQuantity',
  async ({ userId, productId, variant, quantity }, { rejectWithValue }) => {
    try {
      const cartRef = doc(db, 'carts', userId)
      const cartSnap = await getDoc(cartRef)
      
      if (!cartSnap.exists()) return { success: false }
      
      const items = cartSnap.data().items
      const newItems = items.map(i => 
        i.productId === productId && i.variant === variant
          ? { ...i, quantity }
          : i
      ).filter(i => i.quantity > 0)
      
      const totalAmount = newItems.reduce((sum, i) => sum + (i.price * i.quantity), 0)
      
      await updateDoc(cartRef, {
        items: newItems,
        totalAmount,
        updatedAt: new Date().toISOString()
      })
      
      return { 
        items: newItems, 
        totalAmount,
        success: true 
      }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const clearCart = createAsyncThunk(
  'cart/clearCart',
  async (userId, { rejectWithValue }) => {
    try {
      const cartRef = doc(db, 'carts', userId)
      await setDoc(cartRef, {
        userId,
        items: [],
        totalAmount: 0,
        updatedAt: new Date().toISOString()
      })
      
      return { items: [], totalAmount: 0, success: true }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    totalAmount: 0,
    itemCount: 0,
    loading: false,
    error: null
  },
  reducers: {
    setCart: (state, action) => {
      state.items = action.payload.items || []
      state.totalAmount = action.payload.totalAmount || 0
      state.itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0)
      state.loading = false
    },
    clearCartState: (state) => {
      state.items = []
      state.totalAmount = 0
      state.itemCount = 0
      state.loading = false
      state.error = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.items || []
        state.totalAmount = action.payload.totalAmount || 0
        state.itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0)
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      .addCase(addToCart.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.items || []
        state.totalAmount = action.payload.totalAmount || 0
        state.itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0)
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.items = action.payload.items || []
        state.totalAmount = action.payload.totalAmount || 0
        state.itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0)
      })
      
      .addCase(updateCartQuantity.fulfilled, (state, action) => {
        state.items = action.payload.items || []
        state.totalAmount = action.payload.totalAmount || 0
        state.itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0)
      })
      
      .addCase(clearCart.fulfilled, (state) => {
        state.items = []
        state.totalAmount = 0
        state.itemCount = 0
      })
  }
})

export const { setCart, clearCartState } = cartSlice.actions
export default cartSlice.reducer