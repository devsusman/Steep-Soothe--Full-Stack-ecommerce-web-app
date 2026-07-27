// src/pages/customer/ProductDetail.jsx
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { doc, getDoc, collection, query, where, getDocs } from 'firebase/firestore'
import { db } from '../../firebase/config'
import { addToCart } from '../../redux/slices/cartSlice'
import { 
  ShoppingCart, 
  Heart, 
  Star, 
  Truck, 
  Shield, 
  ArrowLeft,
  Minus,
  Plus,
  Zap,
  Check,
  Share2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'

const ProductDetail = () => {
  const { slug } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { items } = useSelector((state) => state.products)
  const { user } = useSelector((state) => state.auth)
  
  const [product, setProduct] = useState(null)
  const [productLoading, setProductLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [addingToCart, setAddingToCart] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [relatedProducts, setRelatedProducts] = useState([])
  const [isWishlisted, setIsWishlisted] = useState(false)

  useEffect(() => {
    const findProduct = async () => {
      setProductLoading(true)
      
      try {
        // First, try to find in Redux state
        if (items.length > 0) {
          // Try by slug first
          let found = items.find(p => p.slug === slug)
          
          // If not found by slug, try by id
          if (!found) {
            found = items.find(p => p.id === slug)
          }
          
          if (found) {
            setProduct(found)
            findRelatedProducts(found.category)
            setProductLoading(false)
            return
          }
        }
        
        // If not in Redux, fetch from Firestore
        await fetchProductFromFirestore()
      } catch (error) {
        console.error('Error finding product:', error)
        setProduct(null)
        setProductLoading(false)
      }
    }
    
    findProduct()
  }, [slug, items])

  // Fetch product directly from Firestore
  const fetchProductFromFirestore = async () => {
    try {
      setProductLoading(true)
      
      // Try to find by slug
      const productsRef = collection(db, 'products')
      let q = query(productsRef, where('slug', '==', slug))
      let snapshot = await getDocs(q)
      
      if (!snapshot.empty) {
        const docData = snapshot.docs[0]
        const productData = { id: docData.id, ...docData.data() }
        setProduct(productData)
        findRelatedProducts(productData.category)
        setProductLoading(false)
        return
      }
      
      // If not found by slug, try by ID
      const docRef = doc(db, 'products', slug)
      const docSnap = await getDoc(docRef)
      
      if (docSnap.exists()) {
        const productData = { id: docSnap.id, ...docSnap.data() }
        setProduct(productData)
        findRelatedProducts(productData.category)
        setProductLoading(false)
        return
      }
      
      // If still not found, try by name (fallback)
      q = query(productsRef, where('name', '==', slug))
      snapshot = await getDocs(q)
      
      if (!snapshot.empty) {
        const docData = snapshot.docs[0]
        const productData = { id: docData.id, ...docData.data() }
        setProduct(productData)
        findRelatedProducts(productData.category)
        setProductLoading(false)
        return
      }
      
      // Product not found
      setProduct(null)
      setProductLoading(false)
      
    } catch (error) {
      console.error('Error fetching product:', error)
      setProduct(null)
      setProductLoading(false)
    }
  }

  // Find related products
  const findRelatedProducts = (category) => {
    if (!category) return
    
    const related = items
      .filter(p => p.category === category && p.id !== product?.id)
      .slice(0, 4)
    setRelatedProducts(related)
  }

  const handleAddToCart = async () => {
    if (!product) return
    if (!user) {
      navigate('/login', { state: { from: `/products/${slug}` } })
      return
    }
    
    setAddingToCart(true)
    setError('')
    setSuccess('')
    
    try {
      const result = await dispatch(addToCart({
        userId: user.uid,
        product: {
          id: product.id,
          name: product.name,
          images: product.images || ['/placeholder.jpg'],
          price: product.price,
        },
        variant: null,
        quantity: quantity
      })).unwrap()
      
      if (result.success) {
        setSuccess('✅ Added to cart successfully!')
        setTimeout(() => setSuccess(''), 3000)
      }
    } catch (error) {
      console.error('Error adding to cart:', error)
      setError('Failed to add to cart. Please try again.')
    } finally {
      setAddingToCart(false)
    }
  }

  const handleBuyNow = async () => {
    if (!product) return
    if (!user) {
      navigate('/login', { state: { from: `/products/${slug}` } })
      return
    }
    
    setAddingToCart(true)
    setError('')
    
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
        quantity: quantity
      })).unwrap()
      
      navigate('/checkout')
    } catch (error) {
      console.error('Error:', error)
      setError('Failed to process. Please try again.')
      setAddingToCart(false)
    }
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product?.name,
        text: `Check out ${product?.name} on Steep & Soothe!`,
        url: window.location.href,
      }).catch(() => {})
    } else {
      navigator.clipboard.writeText(window.location.href)
      setSuccess('✅ Link copied to clipboard!')
      setTimeout(() => setSuccess(''), 3000)
    }
  }

  const nextImage = () => {
    if (product?.images?.length > 1) {
      setSelectedImage((prev) => (prev + 1) % product.images.length)
    }
  }

  const prevImage = () => {
    if (product?.images?.length > 1) {
      setSelectedImage((prev) => (prev - 1 + product.images.length) % product.images.length)
    }
  }

  // Show loading state
  if (productLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-1/2">
              <div className="bg-gray-200 rounded-xl h-96 w-full"></div>
              <div className="flex gap-2 mt-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-20 h-20 bg-gray-200 rounded-lg"></div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 space-y-4">
              <div className="h-8 bg-gray-200 rounded w-3/4"></div>
              <div className="h-6 bg-gray-200 rounded w-1/4"></div>
              <div className="h-12 bg-gray-200 rounded w-1/3"></div>
              <div className="h-24 bg-gray-200 rounded w-full"></div>
              <div className="h-12 bg-gray-200 rounded w-1/3"></div>
              <div className="space-y-2">
                <div className="h-10 bg-gray-200 rounded w-full"></div>
                <div className="h-10 bg-gray-200 rounded w-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Show not found state
  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
          <p className="text-gray-500 mb-8">
            The product you're looking for doesn't exist or has been removed.
          </p>
          <Link 
            to="/products" 
            className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Products
          </Link>
        </div>
      </div>
    )
  }

  const inStock = product.inventory > 0

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-amber-600">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-amber-600">Products</Link>
        <span>/</span>
        <span className="text-gray-700 font-medium">{product.name}</span>
      </nav>

      {/* Back Button */}
      <Link to="/products" className="inline-flex items-center gap-2 text-gray-500 hover:text-amber-600 transition-colors mb-6">
        <ArrowLeft className="w-4 h-4" />
        Back to Products
      </Link>

      {/* Messages */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 text-red-600">
          {error}
        </div>
      )}
      {success && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 text-green-600 flex items-center gap-2">
          <Check className="w-5 h-5" />
          {success}
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Product Images */}
        <div className="lg:w-1/2">
          <div className="relative bg-gray-50 rounded-xl overflow-hidden border border-gray-200">
            <img
              src={product.images?.[selectedImage] || 'https://via.placeholder.com/600x600/5B4B3A/FFFFFF?text=Tea'}
              alt={product.name}
              className="w-full h-[400px] sm:h-[500px] object-cover"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/600x600/5B4B3A/FFFFFF?text=Tea'
              }}
            />
            
            {product.images && product.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-white/80 hover:bg-white rounded-full shadow-md transition-all hover:scale-110"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white/80 hover:bg-white rounded-full shadow-md transition-all hover:scale-110"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
            
            {product.images && product.images.length > 1 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 text-white text-xs px-3 py-1 rounded-full">
                {selectedImage + 1} / {product.images.length}
              </div>
            )}
          </div>
          
          {product.images && product.images.length > 1 && (
            <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-colors ${
                    selectedImage === index ? 'border-amber-500' : 'border-transparent'
                  } hover:border-amber-300`}
                >
                  <img 
                    src={image} 
                    alt={`${product.name} ${index + 1}`} 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/80x80/5B4B3A/FFFFFF?text=Tea'
                    }}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="lg:w-1/2 space-y-6">
          {/* Title & Category */}
          <div>
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
                <p className="text-gray-500 mt-1 capitalize">{product.category || 'Tea'}</p>
              </div>
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="p-2 border border-gray-200 rounded-lg hover:border-amber-500 transition-colors"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
              </button>
            </div>
          </div>

          {/* Rating */}
          {product.rating && (
            <div className="flex items-center gap-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-amber-500 text-amber-500' : 'text-gray-300'}`} />
                ))}
              </div>
              <span className="font-medium">{product.rating}</span>
              <span className="text-gray-500">(2,000+ reviews)</span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center gap-3">
            <span className="text-3xl font-bold text-amber-600">${product.price?.toFixed(2)}</span>
            {product.comparePrice && (
              <span className="text-lg text-gray-400 line-through">${product.comparePrice.toFixed(2)}</span>
            )}
            {product.comparePrice && (
              <span className="bg-green-100 text-green-700 text-sm font-medium px-2.5 py-0.5 rounded-full">
                Save ${(product.comparePrice - product.price).toFixed(2)}
              </span>
            )}
          </div>

          {/* Stock Status */}
          <div className="flex items-center gap-2">
            <span className={`text-sm font-medium ${inStock ? 'text-green-600' : 'text-red-600'}`}>
              {inStock ? '✅ In Stock' : '❌ Out of Stock'}
            </span>
            {inStock && (
              <span className="text-sm text-gray-500">
                ({product.inventory} available)
              </span>
            )}
          </div>

          {/* Description */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
            <p className="text-gray-600 leading-relaxed">
              {product.description || product.shortDesc || 'Premium quality tea for the perfect brew.'}
            </p>
          </div>

          {/* Product Details */}
          <div className="grid grid-cols-2 gap-4 py-4 border-y border-gray-200">
            {product.roastLevel && (
              <div>
                <p className="text-sm text-gray-500">Roast Level</p>
                <p className="font-medium capitalize">{product.roastLevel}</p>
              </div>
            )}
            {product.origin && (
              <div>
                <p className="text-sm text-gray-500">Origin</p>
                <p className="font-medium">{product.origin}</p>
              </div>
            )}
            {product.grindType && (
              <div>
                <p className="text-sm text-gray-500">Grind Type</p>
                <p className="font-medium capitalize">{product.grindType}</p>
              </div>
            )}
            {product.caffeine && (
              <div>
                <p className="text-sm text-gray-500">Caffeine</p>
                <p className="font-medium capitalize">{product.caffeine}</p>
              </div>
            )}
          </div>

          {/* Quantity Selector */}
          {inStock && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 border border-gray-300 rounded-lg hover:border-amber-500 transition-colors disabled:opacity-50"
                  disabled={quantity <= 1}
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-lg font-medium w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.inventory, quantity + 1))}
                  className="p-2 border border-gray-300 rounded-lg hover:border-amber-500 transition-colors disabled:opacity-50"
                  disabled={quantity >= product.inventory}
                >
                  <Plus className="w-4 h-4" />
                </button>
                <span className="text-sm text-gray-500 ml-2">
                  Max: {product.inventory}
                </span>
              </div>
            </div>
          )}

          {/* Login Required Message */}
          {!user && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <p className="text-sm text-amber-700">
                Please <Link to="/login" className="font-semibold underline">login</Link> to add items to your cart.
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              onClick={handleAddToCart}
              disabled={!inStock || addingToCart || !user}
              className="flex-1 flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white py-3 px-6 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-base"
            >
              {addingToCart ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Adding...
                </>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </>
              )}
            </button>
            
            <button
              onClick={handleBuyNow}
              disabled={!inStock || addingToCart || !user}
              className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-base"
            >
              <Zap className="w-5 h-5" />
              Buy Now
            </button>
          </div>

          {/* Share Button */}
          <button
            onClick={handleShare}
            className="flex items-center gap-2 text-gray-500 hover:text-amber-600 transition-colors text-sm"
          >
            <Share2 className="w-4 h-4" />
            Share this product
          </button>

          {/* Shipping Info */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-gray-200">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Truck className="w-4 h-4 text-amber-500" />
              Free shipping on orders $35+
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Shield className="w-4 h-4 text-amber-500" />
              Quality guaranteed
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <Link
                key={relatedProduct.id}
                to={`/products/${relatedProduct.slug || relatedProduct.id}`}
                className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-amber-400 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="aspect-square overflow-hidden bg-gray-100">
                  <img
                    src={relatedProduct.images?.[0] || 'https://via.placeholder.com/400x400/5B4B3A/FFFFFF?text=Tea'}
                    alt={relatedProduct.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 group-hover:text-amber-600 transition-colors">
                    {relatedProduct.name}
                  </h3>
                  <p className="text-lg font-bold text-amber-600 mt-1">
                    ${relatedProduct.price?.toFixed(2) || '0.00'}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductDetail