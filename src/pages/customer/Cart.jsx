// src/pages/customer/Cart.jsx
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { 
  fetchCart, 
  removeFromCart, 
  updateCartQuantity,
  clearCart
} from '../../redux/slices/cartSlice'
import { 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus,
  ArrowLeft,
  CreditCard
} from 'lucide-react'

const Cart = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { items, totalAmount, itemCount, loading } = useSelector((state) => state.cart)
  const { user } = useSelector((state) => state.auth)

  // Fetch cart when component mounts or user changes
  useEffect(() => {
    if (user?.uid) {
      dispatch(fetchCart(user.uid))
    }
  }, [dispatch, user])

  const handleRemoveItem = (productId, variant) => {
    if (user?.uid) {
      dispatch(removeFromCart({ 
        userId: user.uid, 
        productId, 
        variant 
      }))
    }
  }

  const handleUpdateQuantity = (productId, variant, quantity) => {
    if (quantity < 1) {
      handleRemoveItem(productId, variant)
      return
    }
    if (user?.uid) {
      dispatch(updateCartQuantity({ 
        userId: user.uid, 
        productId, 
        variant,
        quantity 
      }))
    }
  }

  const handleClearCart = () => {
    if (user?.uid && confirm('Are you sure you want to clear your cart?')) {
      dispatch(clearCart(user.uid))
    }
  }

  // Show loading state
  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="animate-spin w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full mx-auto"></div>
        <p className="mt-4 text-gray-500">Loading your cart...</p>
      </div>
    )
  }

  // Empty cart
  if (!items || items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto">
          <div className="bg-gray-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="w-12 h-12 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-8">Looks like you haven't added any items to your cart yet.</p>
          <Link 
            to="/products" 
            className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Start Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Shopping Cart ({itemCount} items)</h1>
        <button
          onClick={handleClearCart}
          className="text-red-500 hover:text-red-600 text-sm font-medium"
        >
          Clear Cart
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="lg:w-2/3 space-y-4">
          {items.map((item) => (
            <div key={`${item.productId}-${item.variant}`} className="bg-white border border-gray-200 rounded-xl p-4 flex gap-4">
              {/* Product Image */}
              <div className="w-24 h-24 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={item.image || '/placeholder.jpg'}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Product Info */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div>
                    <Link 
                      to={`/products/${item.productId}`}
                      className="font-semibold hover:text-amber-600 transition-colors"
                    >
                      {item.name}
                    </Link>
                    {item.variant && (
                      <p className="text-sm text-gray-500">Variant: {item.variant}</p>
                    )}
                    <p className="text-lg font-bold text-amber-600">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  
                  <button
                    onClick={() => handleRemoveItem(item.productId, item.variant)}
                    className="text-red-500 hover:text-red-600 p-2 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-3 mt-2">
                  <button
                    onClick={() => handleUpdateQuantity(item.productId, item.variant, item.quantity - 1)}
                    className="p-1 border border-gray-300 rounded-lg hover:border-amber-500 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-lg font-medium w-8 text-center">{item.quantity}</span>
                  <button
                    onClick={() => handleUpdateQuantity(item.productId, item.variant, item.quantity + 1)}
                    className="p-1 border border-gray-300 rounded-lg hover:border-amber-500 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:w-1/3">
          <div className="bg-white border border-gray-200 rounded-xl p-6 sticky top-24">
            <h2 className="text-lg font-bold mb-4">Order Summary</h2>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal ({itemCount} items)</span>
                <span className="font-medium">${totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="text-green-600">Free</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span>${(totalAmount * 0.1).toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-200 pt-3 mt-3">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-amber-600">${(totalAmount + totalAmount * 0.1).toFixed(2)}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full mt-6 bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
            >
              <CreditCard className="w-4 h-4" />
              Proceed to Checkout
            </button>

            <Link
              to="/products"
              className="block text-center mt-4 text-sm text-gray-500 hover:text-amber-600 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart