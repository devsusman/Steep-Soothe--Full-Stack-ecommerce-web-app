// // src/pages/customer/Home.jsx
// import { useEffect } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { Link } from 'react-router-dom'
// import { fetchProducts } from '../../redux/slices/productSlice'
// import { motion } from 'framer-motion'
// import { ArrowRight, Leaf, Truck, ShieldCheck, Star } from 'lucide-react'

// const Home = () => {
//   const dispatch = useDispatch()
//   const { items: products, loading } = useSelector((state) => state.products)

//   useEffect(() => {
//     // Fetch all products (no filter)
//     dispatch(fetchProducts({}))
//   }, [dispatch])

//   const categories = [
//     { name: 'Green Tea', image: '🍵', slug: 'green', desc: 'Fresh & antioxidant-rich' },
//     { name: 'Black Tea', image: '☕', slug: 'black', desc: 'Bold & full-bodied' },
//     { name: 'Herbal', image: '🌿', slug: 'herbal', desc: 'Caffeine-free wellness' },
//     { name: 'Oolong', image: '🫖', slug: 'oolong', desc: 'Partially oxidized' },
//   ]

//   const features = [
//     { icon: Leaf, title: '100% Organic', desc: 'Sourced from certified organic farms' },
//     { icon: Truck, title: 'Free Shipping', desc: 'On orders over $35' },
//     { icon: ShieldCheck, title: 'Quality Guaranteed', desc: 'Hand-picked & inspected' },
//     { icon: Star, title: '4.9/5 Rating', desc: 'From 2,000+ happy customers' },
//   ]

//   // Get active products
//   const activeProducts = products.filter(p => p.isActive !== false)
  
//   // Get featured products
//   const featuredProducts = activeProducts.filter(p => p.isFeatured).slice(0, 4)
  
//   // Get all products for display (if no featured)
//   const allProducts = activeProducts.slice(0, 4)
  
//   // Display products (featured first, then all)
//   const displayProducts = featuredProducts.length > 0 ? featuredProducts : allProducts

//   // Helper to get product link
//   const getProductLink = (product) => {
//     return `/products/${product.slug || product.id}`
//   }

//   return (
//     <div className="space-y">
//       {/* Hero Section */}
//       <section className="relative py-20 lg:py-32 text-center">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//           <span className="inline-block px-4 py-1.5 bg-primary/20 text-primary-light text-sm font-medium rounded-full mb-6">
//             🍃 Premium Artisan Teas
//           </span>
//           <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
//             Discover the Art of
//             <span className="block bg-gradient-to-r from-accent to-primary-light bg-clip-text text-transparent">
//               Mindful Brewing
//             </span>
//           </h1>
//           <p className="text-xl text-text-muted max-w-2xl mx-auto mb-10">
//             Hand-picked loose-leaf teas from the world's finest gardens. 
//             Every cup tells a story of tradition, craftsmanship, and wellness.
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <Link
//               to="/products"
//               className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary hover:bg-primary-light text-white rounded-xl font-semibold transition-colors"
//             >
//               Shop Collection <ArrowRight className="w-5 h-5" />
//             </Link>
//             <Link
//               to="/about"
//               className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-border hover:border-accent text-text rounded-xl font-semibold transition-colors"
//             >
//               Our Story
//             </Link>
//           </div>
//         </motion.div>
//       </section>

//       {/* Features Bar */}
//       <section className="grid grid-cols-2 lg:grid-cols-4 gap-6">
//         {features.map((feature, idx) => (
//           <motion.div
//             key={idx}
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ delay: idx * 0.1 }}
//             className="bg-bg-card border border-border rounded-xl p-6 text-center hover:border-primary-light transition-colors"
//           >
//             <feature.icon className="w-8 h-8 text-accent mx-auto mb-3" />
//             <h3 className="font-semibold mb-1">{feature.title}</h3>
//             <p className="text-sm text-text-muted">{feature.desc}</p>
//           </motion.div>
//         ))}
//       </section>

//       {/* Categories */}
//       <section>
//         <div className="text-center mb-12">
//           <h2 className="text-3xl font-bold mb-3">Explore by Category</h2>
//           <p className="text-text-muted">Find your perfect brew</p>
//         </div>
//         <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
//           {categories.map((cat, idx) => (
//             <Link
//               key={idx}
//               to={`/products?category=${cat.slug}`}
//               className="group bg-bg-card border border-border rounded-xl p-8 text-center hover:border-accent transition-all hover:-translate-y-1"
//             >
//               <span className="text-5xl mb-4 block">{cat.image}</span>
//               <h3 className="font-semibold text-lg mb-1 group-hover:text-accent transition-colors">
//                 {cat.name}
//               </h3>
//               <p className="text-sm text-text-muted">{cat.desc}</p>
//             </Link>
//           ))}
//         </div>
//       </section>

//       {/* Featured Products */}
//       <section>
//         <div className="flex items-center justify-between mb-12">
//           <div>
//             <h2 className="text-3xl font-bold mb-2">Featured Collection</h2>
//             <p className="text-text-muted">Our most loved teas this season</p>
//           </div>
//           <Link
//             to="/products"
//             className="hidden sm:inline-flex items-center gap-2 text-primary-light hover:text-accent transition-colors"
//           >
//             View All <ArrowRight className="w-4 h-4" />
//           </Link>
//         </div>

//         {loading ? (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//             {[...Array(4)].map((_, i) => (
//               <div key={i} className="bg-bg-card rounded-xl h-80 animate-pulse" />
//             ))}
//           </div>
//         ) : displayProducts.length === 0 ? (
//           <div className="text-center py-12 bg-bg-card rounded-xl border border-border">
//             <p className="text-text-muted">No products available yet.</p>
//             <Link to="/products" className="text-accent hover:text-accent-light mt-2 inline-block">
//               Browse all products
//             </Link>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//             {displayProducts.map((product) => (
//               <Link
//                 key={product.id}
//                 to={getProductLink(product)}
//                 className="group bg-bg-card border border-border rounded-xl overflow-hidden hover:border-accent transition-all hover:-translate-y-1"
//               >
//                 <div className="aspect-square overflow-hidden">
//                   <img
//                     src={product.images?.[0] || 'https://via.placeholder.com/400x400/5B4B3A/FFFFFF?text=Tea'}
//                     alt={product.name}
//                     className="w-full h-full object-cover group-hover:scale-105 transition-transform"
//                     onError={(e) => {
//                       e.target.src = 'https://via.placeholder.com/400x400/5B4B3A/FFFFFF?text=Tea'
//                     }}
//                   />
//                 </div>
//                 <div className="p-4">
//                   <h3 className="font-semibold mb-1 group-hover:text-accent transition-colors line-clamp-1">
//                     {product.name}
//                   </h3>
//                   <p className="text-sm text-text-muted mb-3 line-clamp-2">
//                     {product.shortDesc || product.description || 'Premium quality tea'}
//                   </p>
//                   <div className="flex items-center justify-between">
//                     <span className="text-accent font-bold text-lg">
//                       ${product.price?.toFixed(2) || '0.00'}
//                     </span>
//                     {product.rating && (
//                       <span className="flex items-center gap-1 text-sm text-text-muted">
//                         <Star className="w-4 h-4 fill-accent text-accent" />
//                         {product.rating}
//                       </span>
//                     )}
//                   </div>
//                   {!product.slug && (
//                     <p className="text-xs text-amber-500 mt-1">⚠️ Missing slug</p>
//                   )}
//                 </div>
//               </Link>
//             ))}
//           </div>
//         )}
//       </section>

//       {/* Newsletter */}
//       <section className="bg-gradient-to-r from-primary/20 to-accent/10 rounded-2xl p-12 text-center border border-primary/30">
//         <h2 className="text-3xl font-bold mb-4">Join Our Tea Circle</h2>
//         <p className="text-text-muted max-w-lg mx-auto mb-8">
//           Get weekly brewing guides, exclusive discounts, and early access to new arrivals.
//         </p>
//         <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
//           <input
//             type="email"
//             placeholder="Enter your email"
//             className="flex-1 px-5 py-3 bg-bg-dark border border-border rounded-xl text-text placeholder-text-muted focus:border-primary-light focus:outline-none"
//           />
//           <button
//             type="submit"
//             className="px-6 py-3 bg-primary hover:bg-primary-light text-white rounded-xl font-medium transition-colors"
//           >
//             Subscribe
//           </button>
//         </form>
//       </section>
//     </div>
//   )
// }

// export default Home

import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { fetchProducts } from '../../redux/slices/productSlice'
import { motion } from 'framer-motion'
import { ArrowRight, Leaf, Truck, ShieldCheck, Star } from 'lucide-react'

const Home = () => {
  const dispatch = useDispatch()
  const { items: products, loading } = useSelector((state) => state.products)

  useEffect(() => {
    // Fetch all products (no filter)
    dispatch(fetchProducts({}))
  }, [dispatch])

  const categories = [
    { name: 'Green Tea', image: '🍵', slug: 'green', desc: 'Fresh & antioxidant-rich' },
    { name: 'Black Tea', image: '☕', slug: 'black', desc: 'Bold & full-bodied' },
    { name: 'Herbal', image: '🌿', slug: 'herbal', desc: 'Caffeine-free wellness' },
    { name: 'Oolong', image: '🫖', slug: 'oolong', desc: 'Partially oxidized' },
  ]

  const features = [
    { icon: Leaf, title: '100% Organic', desc: 'Sourced from certified organic farms' },
    { icon: Truck, title: 'Free Shipping', desc: 'On orders over $35' },
    { icon: ShieldCheck, title: 'Quality Guaranteed', desc: 'Hand-picked & inspected' },
    { icon: Star, title: '4.9/5 Rating', desc: 'From 2,000+ happy customers' },
  ]

  // Get active products
  const activeProducts = products.filter(p => p.isActive !== false)
  
  // Get featured products
  const featuredProducts = activeProducts.filter(p => p.isFeatured).slice(0, 4)
  
  // Get all products for display (if no featured)
  const allProducts = activeProducts.slice(0, 4)
  
  // Display products (featured first, then all)
  const displayProducts = featuredProducts.length > 0 ? featuredProducts : allProducts

  // Helper to get product link
  const getProductLink = (product) => {
    return `/products/${product.slug || product.id}`
  }

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-sm font-medium rounded-full mb-6">
            🍃 Premium Artisan Teas
          </span>
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight text-gray-900 dark:text-white">
            Discover the Art of
            <span className="block bg-gradient-to-r from-amber-500 to-amber-300 bg-clip-text text-transparent">
              Mindful Brewing
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-10">
            Hand-picked loose-leaf teas from the world's finest gardens. 
            Every cup tells a story of tradition, craftsmanship, and wellness.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-semibold transition-colors"
            >
              Shop Collection <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-gray-300 dark:border-slate-700 hover:border-amber-500 dark:hover:border-amber-500 text-gray-700 dark:text-gray-300 rounded-xl font-semibold transition-colors"
            >
              Our Story
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Bar */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-6 text-center hover:border-amber-500 dark:hover:border-amber-500 transition-colors"
          >
            <feature.icon className="w-8 h-8 text-amber-500 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">{feature.title}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{feature.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Categories */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">Explore by Category</h2>
          <p className="text-gray-600 dark:text-gray-400">Find your perfect brew</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <Link
              key={idx}
              to={`/products?category=${cat.slug}`}
              className="group bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-8 text-center hover:border-amber-500 dark:hover:border-amber-500 transition-all hover:-translate-y-1"
            >
              <span className="text-5xl mb-4 block">{cat.image}</span>
              <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-200 mb-1 group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors">
                {cat.name}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{cat.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Featured Collection</h2>
            <p className="text-gray-600 dark:text-gray-400">Our most loved teas this season</p>
          </div>
          <Link
            to="/products"
            className="hidden sm:inline-flex items-center gap-2 text-amber-500 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-gray-100 dark:bg-slate-800 rounded-xl h-80 animate-pulse" />
            ))}
          </div>
        ) : displayProducts.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700">
            <p className="text-gray-500 dark:text-gray-400">No products available yet.</p>
            <Link to="/products" className="text-amber-500 hover:text-amber-600 dark:hover:text-amber-400 mt-2 inline-block">
              Browse all products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayProducts.map((product) => (
              <Link
                key={product.id}
                to={getProductLink(product)}
                className="group bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl overflow-hidden hover:border-amber-500 dark:hover:border-amber-500 transition-all hover:-translate-y-1"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={product.images?.[0] || 'https://via.placeholder.com/400x400/5B4B3A/FFFFFF?text=Tea'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x400/5B4B3A/FFFFFF?text=Tea'
                    }}
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-1 group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors line-clamp-1">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">
                    {product.shortDesc || product.description || 'Premium quality tea'}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-amber-500 dark:text-amber-400 font-bold text-lg">
                      ${product.price?.toFixed(2) || '0.00'}
                    </span>
                    {product.rating && (
                      <span className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                        <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                        {product.rating}
                      </span>
                    )}
                  </div>
                  {!product.slug && (
                    <p className="text-xs text-amber-500 mt-1">⚠️ Missing slug</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Newsletter */}
      <section className="bg-gradient-to-r from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20 rounded-2xl p-12 text-center border border-amber-200 dark:border-amber-800">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Join Our Tea Circle</h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-lg mx-auto mb-8">
          Get weekly brewing guides, exclusive discounts, and early access to new arrivals.
        </p>
        <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-5 py-3 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-700 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 focus:border-amber-500 focus:outline-none"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-medium transition-colors"
          >
            Subscribe
          </button>
        </form>
      </section>
    </div>
  )
}

export default Home