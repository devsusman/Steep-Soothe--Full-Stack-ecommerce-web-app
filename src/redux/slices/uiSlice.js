// src/redux/slices/uiSlice.js
// import { createSlice } from '@reduxjs/toolkit'

// const uiSlice = createSlice({
//   name: 'ui',
//   initialState: {
//     // Theme
//     theme: 'dark', // 'dark' | 'light'
    
//     // Loading states
//     loading: false,
//     loadingMessage: '',
    
//     // Notifications
//     toast: null,
    
//     // Modals
//     modal: {
//       isOpen: false,
//       type: null,
//       data: null
//     },
    
//     // Sidebar
//     sidebar: {
//       isOpen: false,
//       activeItem: 'dashboard'
//     }
//   },
//   reducers: {
//     setTheme: (state, action) => {
//       state.theme = action.payload
//     },
//     toggleTheme: (state) => {
//       state.theme = state.theme === 'dark' ? 'light' : 'dark'
//     },
//     setLoading: (state, action) => {
//       state.loading = action.payload
//     },
//     setLoadingMessage: (state, action) => {
//       state.loadingMessage = action.payload
//     },
//     showToast: (state, action) => {
//       state.toast = action.payload
//     },
//     clearToast: (state) => {
//       state.toast = null
//     },
//     openModal: (state, action) => {
//       state.modal = { isOpen: true, type: action.payload.type, data: action.payload.data || null }
//     },
//     closeModal: (state) => {
//       state.modal = { isOpen: false, type: null, data: null }
//     },
//     toggleSidebar: (state) => {
//       state.sidebar.isOpen = !state.sidebar.isOpen
//     },
//     setSidebarActive: (state, action) => {
//       state.sidebar.activeItem = action.payload
//     }
//   }
// })

// export const {
//   setTheme, toggleTheme,
//   setLoading, setLoadingMessage,
//   showToast, clearToast,
//   openModal, closeModal,
//   toggleSidebar, setSidebarActive
// } = uiSlice.actions

// export default uiSlice.reducer

import { createSlice } from '@reduxjs/toolkit'

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    // Theme
    theme: localStorage.getItem('theme') || 'dark',
    
    // Loading states
    loading: false,
    loadingMessage: '',
    
    // Notifications
    toast: null,
    
    // Modals
    modal: {
      isOpen: false,
      type: null,
      data: null
    },
    
    // Sidebar
    sidebar: {
      isOpen: false,
      activeItem: 'dashboard'
    }
  },
  reducers: {
    setTheme: (state, action) => {
      state.theme = action.payload
      localStorage.setItem('theme', action.payload)
    },
    toggleTheme: (state) => {
      const newTheme = state.theme === 'dark' ? 'light' : 'dark'
      state.theme = newTheme
      localStorage.setItem('theme', newTheme)
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setLoadingMessage: (state, action) => {
      state.loadingMessage = action.payload
    },
    showToast: (state, action) => {
      state.toast = action.payload
    },
    clearToast: (state) => {
      state.toast = null
    },
    openModal: (state, action) => {
      state.modal = { isOpen: true, type: action.payload.type, data: action.payload.data || null }
    },
    closeModal: (state) => {
      state.modal = { isOpen: false, type: null, data: null }
    },
    toggleSidebar: (state) => {
      state.sidebar.isOpen = !state.sidebar.isOpen
    },
    setSidebarActive: (state, action) => {
      state.sidebar.activeItem = action.payload
    }
  }
})

export const {
  setTheme, toggleTheme,
  setLoading, setLoadingMessage,
  showToast, clearToast,
  openModal, closeModal,
  toggleSidebar, setSidebarActive
} = uiSlice.actions

export default uiSlice.reducer