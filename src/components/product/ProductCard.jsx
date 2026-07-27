// src/components/product/ProductCard.jsx
import { Link } from 'react-router-dom'
import { Star, Heart, ShoppingCart } from 'lucide-react'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../../redux/slices/cartSlice'

const ProductCard = ({ product }) => {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const [isAdding, setIsAdding] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  
  // Use slug if available, otherwise use id
  const productLink = product.slug || product.id
  
  const handleQuickAdd = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (!user) {
      window.location.href = '/login'
      return
    }
    
    setIsAdding(true)
    
    try {
      await dispatch(addToCart({
        userId: user.uid,
        product: {
          id: product.id,
          name: product.name,
          images: product.images || ['/placeholder.jpg'],
          price: product.price,
        },
        variant: null,
        quantity: 1
      })).unwrap()
      
      setShowSuccess(true)
      setTimeout(() => setShowSuccess(false), 2000)
    } catch (error) {
      console.error('Error adding to cart:', error)
    } finally {
      setIsAdding(false)
    }
  }

  // If no product, show nothing
  if (!product) return null

  return (
    <Link 
      to={`/products/${productLink}`}
      className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-amber-400 transition-all hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Image Container */}
      <div className="aspect-square overflow-hidden relative bg-gray-100">
        <img
          src={product.images?.[0] || 'https://via.placeholder.com/400x400/5B4B3A/FFFFFF?text=Tea'}
          alt={product.name || 'Product'}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x400/5B4B3A/FFFFFF?text=Tea'
          }}
        />
        
        {product.isFeatured && (
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-amber-500 text-white text-xs font-bold rounded-full shadow-md">
            Featured
          </span>
        )}
        
        {product.inventory <= 0 && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold text-sm">
              Out of Stock
            </span>
          </div>
        )}
        
        <button 
          className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-white rounded-full shadow-md transition-all hover:scale-110"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            console.log('Add to wishlist:', product.id)
          }}
        >
          <Heart className="w-4 h-4 text-gray-600 hover:text-red-500 transition-colors" />
        </button>
        
        {product.inventory > 0 && (
          <button
            onClick={handleQuickAdd}
            disabled={isAdding}
            className="absolute bottom-3 right-3 p-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-full shadow-lg transition-all translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isAdding ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : showSuccess ? (
              <span className="text-xs font-bold">✓</span>
            ) : (
              <ShoppingCart className="w-4 h-4" />
            )}
          </button>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 mb-1 group-hover:text-amber-600 transition-colors line-clamp-1">
          {product.name || 'Unnamed Product'}
        </h3>
        
        {product.category && (
          <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">
            {product.category}
          </p>
        )}
        
        <p className="text-sm text-gray-500 mb-3 line-clamp-2">
          {product.shortDesc || product.description || 'Premium quality tea'}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-amber-600">
              ${product.price?.toFixed(2) || '0.00'}
            </span>
            {product.comparePrice && (
              <span className="text-sm text-gray-400 line-through">
                ${product.comparePrice.toFixed(2)}
              </span>
            )}
          </div>
          
          {product.rating && (
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
              <span>{product.rating}</span>
            </div>
          )}
        </div>
        
        {product.inventory > 0 && product.inventory <= 10 && (
          <p className="text-xs text-orange-500 mt-2">
            Only {product.inventory} left in stock!
          </p>
        )}
      </div>
    </Link>
  )
}

export default ProductCard