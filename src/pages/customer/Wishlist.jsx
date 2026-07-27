import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { doc, getDoc, updateDoc } from 'firebase/firestore'
import { db } from '../../firebase/config'
import { Heart, ShoppingCart, Trash2, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'

const Wishlist = () => {
  const { user } = useSelector((state) => state.auth)
  const [wishlistItems, setWishlistItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchWishlist = async () => {
      if (!user?.uid) return

      try {
        const userDoc = await getDoc(doc(db, 'users', user.uid))
        const wishlistIds = userDoc.data()?.wishlist || []

        // Fetch full product details for each wishlisted item
        const items = await Promise.all(
          wishlistIds.map(async (productId) => {
            const productDoc = await getDoc(doc(db, 'products', productId))
            return productDoc.exists() ? { id: productDoc.id, ...productDoc.data() } : null
          })
        )

        setWishlistItems(items.filter(Boolean))
      } catch (error) {
        console.error('Error fetching wishlist:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchWishlist()
  }, [user])

  const removeFromWishlist = async (productId) => {
    try {
      const userRef = doc(db, 'users', user.uid)
      const userDoc = await getDoc(userRef)
      const currentWishlist = userDoc.data()?.wishlist || []

      await updateDoc(userRef, {
        wishlist: currentWishlist.filter(id => id !== productId)
      })

      setWishlistItems(prev => prev.filter(item => item.id !== productId))
      toast.success('Removed from wishlist')
    } catch (error) {
      toast.error('Failed to remove')
    }
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-bg-card rounded-xl h-80 animate-pulse" />
          ))}
        </div>
      </div>
    )
  }

  if (wishlistItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto text-center py-20">
        <Heart className="w-16 h-16 text-text-muted mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Your Wishlist is Empty</h2>
        <p className="text-text-muted mb-6">Save your favorite teas for later.</p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg"
        >
          Explore Teas <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">My Wishlist ({wishlistItems.length})</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {wishlistItems.map((product) => (
          <div
            key={product.id}
            className="bg-bg-card border border-border rounded-xl overflow-hidden group hover:border-accent transition-all"
          >
            <Link to={`/products/${product.slug}`} className="block">
              <div className="aspect-square overflow-hidden">
                <img
                  src={product.images?.[0] || '/placeholder.jpg'}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
              </div>
            </Link>

            <div className="p-4">
              <Link to={`/products/${product.slug}`}>
                <h3 className="font-semibold mb-1 hover:text-accent transition-colors">
                  {product.name}
                </h3>
              </Link>

              <p className="text-accent font-bold text-lg mb-3">${product.price}</p>

              <div className="flex gap-2">
                <Link
                  to={`/products/${product.slug}`}
                  className="flex-1 flex items-center justify-center gap-2 py-2 bg-primary hover:bg-primary-light text-white text-sm rounded-lg transition-colors"
                >
                  <ShoppingCart className="w-4 h-4" />
                  View
                </Link>
                <button
                  onClick={() => removeFromWishlist(product.id)}
                  className="p-2 border border-border rounded-lg hover:border-danger hover:text-danger transition-colors"
                  title="Remove from wishlist"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Wishlist