import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { Routes, Route, Navigate } from 'react-router-dom'
import { ProtectedRoute } from './ProtectedRoute'
import { AdminRoute } from './AdminRoute'

// Customer Pages
import Home from '../pages/customer/Home'
import Products from '../pages/customer/Products'
import ProductDetail from '../pages/customer/ProductDetail'
import Cart from '../pages/customer/Cart'
import Checkout from '../pages/customer/Checkout'
import Login from '../pages/customer/Login'
import Register from '../pages/customer/Register'
import Profile from '../pages/customer/Profile'
import MyOrders from '../pages/customer/MyOrders'
import Wishlist from '../pages/customer/Wishlist'
import Addresses from '../pages/customer/Addresses'
import About from '../pages/customer/About'
import Contact from '../pages/customer/Contact'
import ReturnPolicy from '../pages/customer/ReturnPolicy'
import ShippingInfo from '../pages/customer/ShippingInfo'
import FAQ from '../pages/customer/FAQ'

// Admin Pages
import AdminDashboard from '../pages/admin/Dashboard'
import AdminProducts from '../pages/admin/Products'
import AdminOrders from '../pages/admin/Orders'
import AdminUsers from '../pages/admin/Users'
import AdminRegister from '../pages/admin/AdminRegister'

// Layouts
import MainLayout from '../components/common/MainLayout'
import AdminLayout from '../components/common/AdminLayout'

const AppRoutes = () => {
  const theme = useSelector((state) => state.ui?.theme)

  useEffect(() => {
    
    
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
      
    } else {
      document.documentElement.classList.remove('dark')
     
    }
  }, [theme])

  return (
    <Routes>
      {/* Customer Routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:slug" element={<ProductDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/returns" element={<ReturnPolicy />} />
        <Route path="/shipping" element={<ShippingInfo />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/admin/register" element={<AdminRegister />} />

        <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
        <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/my-orders" element={<ProtectedRoute><MyOrders /></ProtectedRoute>} />
        <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
        <Route path="/addresses" element={<ProtectedRoute><Addresses /></ProtectedRoute>} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="users" element={<AdminUsers />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes