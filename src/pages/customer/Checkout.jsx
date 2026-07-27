// src/pages/customer/Checkout.jsx
import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../../firebase/config'
import { clearCartState } from '../../redux/slices/cartSlice'
import { 
  ArrowLeft, 
  CreditCard, 
  Truck, 
  MapPin,
  CheckCircle,
  Loader
} from 'lucide-react'

const Checkout = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useSelector((state) => state.auth)
  const { items, totalAmount } = useSelector((state) => state.cart)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderId, setOrderId] = useState('')
  
  const [shippingAddress, setShippingAddress] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'US'
  })
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [formErrors, setFormErrors] = useState({})

  // Redirect if cart is empty
  useEffect(() => {
    if (items.length === 0 && !orderPlaced) {
      navigate('/cart')
    }
  }, [items, navigate, orderPlaced])

  // Pre-fill user info
  useEffect(() => {
    if (user) {
      setShippingAddress(prev => ({
        ...prev,
        fullName: user.displayName || '',
        email: user.email || ''
      }))
    }
  }, [user])

  const validateForm = () => {
    const errors = {}
    if (!shippingAddress.fullName.trim()) errors.fullName = 'Full name is required'
    if (!shippingAddress.email.trim()) errors.email = 'Email is required'
    if (!shippingAddress.address.trim()) errors.address = 'Address is required'
    if (!shippingAddress.city.trim()) errors.city = 'City is required'
    if (!shippingAddress.state.trim()) errors.state = 'State is required'
    if (!shippingAddress.zipCode.trim()) errors.zipCode = 'ZIP code is required'
    
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const generateOrderNumber = () => {
    const date = new Date()
    const year = date.getFullYear().toString().slice(-2)
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0')
    return `ORD-${year}${month}${day}-${random}`
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return
    if (!user) {
      navigate('/login', { state: { from: '/checkout' } })
      return
    }

    setLoading(true)
    setError('')

    try {
      // Calculate totals
      const subtotal = totalAmount
      const tax = subtotal * 0.1 // 10% tax
      const shipping = 0 // Free shipping
      const grandTotal = subtotal + tax + shipping

      // Create order in Firestore with the structure your admin expects
      const orderData = {
        orderNumber: generateOrderNumber(),
        userId: user.uid,
        userEmail: user.email,
        userName: user.displayName || shippingAddress.fullName,
        items: items.map(item => ({
          productId: item.productId,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image || '/placeholder.jpg',
          variant: item.variant || null
        })),
        pricing: {
          subtotal: subtotal,
          tax: tax,
          shipping: shipping,
          total: grandTotal
        },
        shippingAddress: {
          fullName: shippingAddress.fullName,
          email: shippingAddress.email,
          address: shippingAddress.address,
          city: shippingAddress.city,
          state: shippingAddress.state,
          zipCode: shippingAddress.zipCode,
          country: shippingAddress.country
        },
        paymentMethod: paymentMethod,
        status: 'pending',
        trackingNumber: null,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        timeline: [
          {
            status: 'pending',
            note: 'Order placed successfully',
            timestamp: new Date().toISOString()
          }
        ]
      }

      const docRef = await addDoc(collection(db, 'orders'), orderData)
      
      setOrderId(docRef.id)
      setOrderPlaced(true)
      
      // Clear cart
      dispatch(clearCartState())
      
    } catch (err) {
      console.error('Order error:', err)
      setError('Failed to place order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Order success page
  if (orderPlaced) {
    return (
      <div className="container mx-auto px-4 py-16 max-w-lg text-center">
        <div className="bg-green-50 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-12 h-12 text-green-500" />
        </div>
        <h1 className="text-2xl font-bold mb-4">Order Placed Successfully!</h1>
        <p className="text-gray-500 mb-2">Thank you for your order.</p>
        <p className="text-sm text-gray-400 mb-6">Order #: {generateOrderNumber()}</p>
        
        <div className="bg-gray-50 rounded-xl p-6 text-left mb-6">
          <p className="font-semibold mb-2">Order Summary</p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Items:</span>
              <span>{items.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Subtotal:</span>
              <span>${totalAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Tax (10%):</span>
              <span>${(totalAmount * 0.1).toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Shipping:</span>
              <span className="text-green-600">Free</span>
            </div>
            <div className="flex justify-between border-t border-gray-200 pt-2 mt-2">
              <span className="font-bold">Total:</span>
              <span className="font-bold text-amber-600">${(totalAmount + totalAmount * 0.1).toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Payment:</span>
              <span className="capitalize">{paymentMethod}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Status:</span>
              <span className="text-yellow-600 font-medium">Pending</span>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Link 
            to="/my-orders"
            className="flex-1 bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-lg font-medium transition-colors text-center"
          >
            View My Orders
          </Link>
          <Link 
            to="/products"
            className="flex-1 border border-gray-300 hover:border-amber-500 py-3 rounded-lg font-medium transition-colors text-center"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  // Checkout form
  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/cart" className="inline-flex items-center gap-2 text-gray-500 hover:text-amber-600 mb-6">
        <ArrowLeft className="w-4 h-4" />
        Back to Cart
      </Link>

      <h1 className="text-2xl font-bold mb-8">Checkout</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Checkout Form */}
        <div className="lg:w-2/3">
          <form onSubmit={handlePlaceOrder} className="space-y-6">
            {/* Shipping Address */}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-amber-600" />
                Shipping Address
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={shippingAddress.fullName}
                    onChange={(e) => setShippingAddress({
                      ...shippingAddress,
                      fullName: e.target.value
                    })}
                    className={`w-full px-4 py-2 border ${formErrors.fullName ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100`}
                  />
                  {formErrors.fullName && (
                    <p className="text-red-500 text-sm mt-1">{formErrors.fullName}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={shippingAddress.email}
                    onChange={(e) => setShippingAddress({
                      ...shippingAddress,
                      email: e.target.value
                    })}
                    className={`w-full px-4 py-2 border ${formErrors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100`}
                  />
                  {formErrors.email && (
                    <p className="text-red-500 text-sm mt-1">{formErrors.email}</p>
                  )}
                </div>
                
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address *
                  </label>
                  <input
                    type="text"
                    value={shippingAddress.address}
                    onChange={(e) => setShippingAddress({
                      ...shippingAddress,
                      address: e.target.value
                    })}
                    className={`w-full px-4 py-2 border ${formErrors.address ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100`}
                  />
                  {formErrors.address && (
                    <p className="text-red-500 text-sm mt-1">{formErrors.address}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    value={shippingAddress.city}
                    onChange={(e) => setShippingAddress({
                      ...shippingAddress,
                      city: e.target.value
                    })}
                    className={`w-full px-4 py-2 border ${formErrors.city ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100`}
                  />
                  {formErrors.city && (
                    <p className="text-red-500 text-sm mt-1">{formErrors.city}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    State *
                  </label>
                  <input
                    type="text"
                    value={shippingAddress.state}
                    onChange={(e) => setShippingAddress({
                      ...shippingAddress,
                      state: e.target.value
                    })}
                    className={`w-full px-4 py-2 border ${formErrors.state ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100`}
                  />
                  {formErrors.state && (
                    <p className="text-red-500 text-sm mt-1">{formErrors.state}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    ZIP Code *
                  </label>
                  <input
                    type="text"
                    value={shippingAddress.zipCode}
                    onChange={(e) => setShippingAddress({
                      ...shippingAddress,
                      zipCode: e.target.value
                    })}
                    className={`w-full px-4 py-2 border ${formErrors.zipCode ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100`}
                  />
                  {formErrors.zipCode && (
                    <p className="text-red-500 text-sm mt-1">{formErrors.zipCode}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Country
                  </label>
                  <select
                    value={shippingAddress.country}
                    onChange={(e) => setShippingAddress({
                      ...shippingAddress,
                      country: e.target.value
                    })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100"
                  >
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                    <option value="UK">United Kingdom</option>
                    <option value="AU">Australia</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-amber-600" />
                Payment Method
              </h2>
              
              <div className="space-y-3">
                {['card', 'paypal', 'cash'].map((method) => (
                  <label key={method} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:border-amber-500 transition-colors">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method}
                      checked={paymentMethod === method}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-4 h-4 text-amber-600 focus:ring-amber-500"
                    />
                    <span className="capitalize font-medium">{method}</span>
                    {method === 'card' && <span className="text-xs text-gray-400">(Visa, Mastercard, Amex)</span>}
                    {method === 'cash' && <span className="text-xs text-gray-400">(Cash on delivery)</span>}
                  </label>
                ))}
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-600 text-sm">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || items.length === 0}
              className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  Placing Order...
                </>
              ) : (
                <>
                  <Truck className="w-5 h-5" />
                  Place Order • ${(totalAmount + totalAmount * 0.1).toFixed(2)}
                </>
              )}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:w-1/3">
          <div className="bg-white border border-gray-200 rounded-xl p-6 sticky top-24">
            <h2 className="text-lg font-bold mb-4">Order Summary</h2>
            
            <div className="space-y-4 max-h-60 overflow-y-auto">
              {items.map((item) => (
                <div key={`${item.productId}-${item.variant}`} className="flex gap-3 pb-3 border-b border-gray-100">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img src={item.image || '/placeholder.jpg'} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{item.name}</p>
                    <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    <p className="text-sm font-bold text-amber-600">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="space-y-2 text-sm pt-4 border-t border-gray-200">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Shipping</span>
                <span className="text-green-600">Free</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Tax (10%)</span>
                <span>${(totalAmount * 0.1).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-3 border-t border-gray-200">
                <span>Total</span>
                <span className="text-amber-600">${(totalAmount + totalAmount * 0.1).toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout