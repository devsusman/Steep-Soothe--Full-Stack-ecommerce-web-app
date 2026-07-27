// src/redux/slices/orderSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { 
  collection, 
  query, 
  where, 
  orderBy, 
  onSnapshot,
  doc,
  updateDoc,
  serverTimestamp,
  arrayUnion
} from 'firebase/firestore'
import { db } from '../../firebase/config'

// Real-time orders subscription
export const subscribeToOrders = (userId) => (dispatch) => {
  if (!userId) return () => {}
  
  const q = query(
    collection(db, 'orders'),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc')
  )
  
  const unsubscribe = onSnapshot(q, (snapshot) => {
    const orders = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
    dispatch(setOrders(orders))
  })
  
  return unsubscribe
}

// Admin: Get ALL orders
export const subscribeToAllOrders = () => (dispatch) => {
  const q = query(
    collection(db, 'orders'),
    orderBy('createdAt', 'desc')
  )
  
  const unsubscribe = onSnapshot(q, (snapshot) => {
    const orders = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
    dispatch(setOrders(orders))
  })
  
  return unsubscribe
}

// Admin: Update order status
export const updateOrderStatus = createAsyncThunk(
  'orders/updateStatus',
  async ({ orderId, status, note, trackingNumber }, { rejectWithValue }) => {
    try {
      const orderRef = doc(db, 'orders', orderId)
      
      const updateData = {
        status,
        updatedAt: serverTimestamp()
      }
      
      // Add timeline entry
      const timelineEntry = {
        status,
        note: note || `Order ${status}`,
        timestamp: new Date().toISOString()
      }
      
      if (trackingNumber) {
        updateData.trackingNumber = trackingNumber
      }
      
      await updateDoc(orderRef, {
        ...updateData,
        timeline: arrayUnion(timelineEntry)
      })
      
      return { orderId, status, success: true }
    } catch (error) {
      console.error('Update order status error:', error)
      return rejectWithValue(error.message)
    }
  }
)

// Cancel order (customer)
export const cancelOrder = createAsyncThunk(
  'orders/cancelOrder',
  async ({ orderId, reason }, { rejectWithValue }) => {
    try {
      const orderRef = doc(db, 'orders', orderId)
      
      await updateDoc(orderRef, {
        status: 'cancelled',
        updatedAt: serverTimestamp(),
        cancellationReason: reason || 'Customer cancelled order',
        timeline: arrayUnion({
          status: 'cancelled',
          note: `Order cancelled: ${reason || 'Customer cancelled'}`,
          timestamp: new Date().toISOString()
        })
      })
      
      return { orderId, status: 'cancelled', success: true }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const orderSlice = createSlice({
  name: 'orders',
  initialState: {
    items: [],
    currentOrder: null,
    loading: false,
    error: null
  },
  reducers: {
    setOrders: (state, action) => {
      state.items = action.payload || []
    },
    setCurrentOrder: (state, action) => {
      state.currentOrder = action.payload
    },
    clearOrders: (state) => {
      state.items = []
      state.currentOrder = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(updateOrderStatus.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        state.loading = false
        // Update the order in the list
        const { orderId, status } = action.payload
        const order = state.items.find(o => o.id === orderId)
        if (order) {
          order.status = status
          order.updatedAt = new Date().toISOString()
        }
        if (state.currentOrder && state.currentOrder.id === orderId) {
          state.currentOrder.status = status
        }
      })
      .addCase(updateOrderStatus.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(cancelOrder.fulfilled, (state, action) => {
        const { orderId } = action.payload
        const order = state.items.find(o => o.id === orderId)
        if (order) {
          order.status = 'cancelled'
        }
        if (state.currentOrder && state.currentOrder.id === orderId) {
          state.currentOrder.status = 'cancelled'
        }
      })
  }
})

export const { setOrders, setCurrentOrder, clearOrders } = orderSlice.actions
export default orderSlice.reducer


