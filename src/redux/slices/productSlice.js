// src/redux/slices/productSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { collection, getDocs, query, where, orderBy, limit as firestoreLimit, startAfter } from 'firebase/firestore'
import { db } from '../../firebase/config'

// Initial state
const initialState = {
  items: [],
  loading: false,
  error: null,
  filters: {
    category: '',
    search: '',
    sort: 'newest',
    priceRange: [0, 100],
    roastLevel: [],
    origin: [],
    grindType: [],
    caffeine: [],
  },
  pagination: {
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 1
  }
}

// Fetch products directly from Firestore
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (filters = {}, { getState, rejectWithValue }) => {
    try {
      let productsRef = collection(db, 'products')
      const constraints = []
      
      // Add filters
      if (filters.category) {
        constraints.push(where('category', '==', filters.category))
      }
      
      if (filters.isActive !== undefined) {
        constraints.push(where('isActive', '==', filters.isActive))
      }
      
      if (filters.isFeatured !== undefined) {
        constraints.push(where('isFeatured', '==', filters.isFeatured))
      }
      
      // Add sorting
      if (filters.sort === 'price-low') {
        constraints.push(orderBy('price', 'asc'))
      } else if (filters.sort === 'price-high') {
        constraints.push(orderBy('price', 'desc'))
      } else {
        constraints.push(orderBy('createdAt', 'desc'))
      }
      
      // Build query
      let q = query(productsRef, ...constraints)
      
      // Execute query
      const snapshot = await getDocs(q)
      let products = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      
      // Apply additional filters (array filters that can't be done in Firestore)
      if (filters.roastLevel && filters.roastLevel.length > 0) {
        products = products.filter(p => filters.roastLevel.includes(p.roastLevel))
      }
      
      if (filters.origin && filters.origin.length > 0) {
        products = products.filter(p => filters.origin.includes(p.origin))
      }
      
      if (filters.grindType && filters.grindType.length > 0) {
        products = products.filter(p => filters.grindType.includes(p.grindType))
      }
      
      if (filters.caffeine && filters.caffeine.length > 0) {
        products = products.filter(p => filters.caffeine.includes(p.caffeine))
      }
      
      // Price range filter
      if (filters.priceRange) {
        products = products.filter(p => 
          p.price >= filters.priceRange[0] && 
          p.price <= filters.priceRange[1]
        )
      }
      
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        products = products.filter(p => 
          p.name?.toLowerCase().includes(searchLower) ||
          p.description?.toLowerCase().includes(searchLower) ||
          p.category?.toLowerCase().includes(searchLower)
        )
      }
      
      return {
        products,
        total: products.length,
        totalPages: Math.ceil(products.length / 12)
      }
    } catch (error) {
      console.error('Error fetching products:', error)
      return rejectWithValue(error.message)
    }
  }
)

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
      state.pagination.page = 1
    },
    clearFilters: (state) => {
      state.filters = initialState.filters
      state.pagination.page = 1
    },
    setPage: (state, action) => {
      state.pagination.page = action.payload
    },
    resetProducts: (state) => {
      state.items = []
      state.loading = false
      state.error = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.products || []
        state.pagination.total = action.payload.total || 0
        state.pagination.totalPages = action.payload.totalPages || 1
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Failed to fetch products'
      })
  }
})

export const { setFilters, clearFilters, setPage, resetProducts } = productSlice.actions
export default productSlice.reducer