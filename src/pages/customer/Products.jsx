// src/pages/customer/Products.jsx
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams, Link } from 'react-router-dom'
import { fetchProducts, setFilters } from '../../redux/slices/productSlice'
import ProductCard from '../../components/product/ProductCard'
import FilterSidebar  from '../../components/product/FilterSidebar'
import { 
  Grid3x3, 
  List, 
  Filter, 
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
  X
} from 'lucide-react'

const Products = () => {
  const dispatch = useDispatch()
  const [searchParams] = useSearchParams()
  const { items: products, loading, filters, pagination } = useSelector((state) => state.products)
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'list'
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [sortOption, setSortOption] = useState('newest')
  const [showSortDropdown, setShowSortDropdown] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  
  // Get category from URL
  const categoryFromUrl = searchParams.get('category')
  const searchFromUrl = searchParams.get('search')

  useEffect(() => {
    // If there's a category in URL, add it to filters
    if (categoryFromUrl) {
      dispatch(setFilters({ 
        ...filters, 
        category: categoryFromUrl 
      }))
    } else if (searchFromUrl) {
      dispatch(setFilters({
        ...filters,
        search: searchFromUrl
      }))
    } else {
      dispatch(fetchProducts(filters))
    }
  }, [categoryFromUrl, searchFromUrl, dispatch])

  // Handle filter changes from FilterSidebar
  const handleFilterChange = (newFilters) => {
    dispatch(setFilters(newFilters))
    dispatch(fetchProducts(newFilters))
  }

  // Handle sort change
  const handleSortChange = (sort) => {
    setSortOption(sort)
    setShowSortDropdown(false)
    dispatch(setFilters({ ...filters, sort }))
    dispatch(fetchProducts({ ...filters, sort }))
  }

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page)
    dispatch(fetchProducts({ ...filters, page }))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Clear all filters
  const clearAllFilters = () => {
    dispatch(setFilters({
      category: '',
      search: '',
      sort: 'newest',
      priceRange: [0, 100],
      roastLevel: [],
      origin: [],
      grindType: [],
      caffeine: [],
    }))
    dispatch(fetchProducts({}))
  }

  // Get category title
  const getCategoryTitle = () => {
    if (categoryFromUrl) {
      const categoryNames = {
        green: 'Green Tea',
        black: 'Black Tea',
        herbal: 'Herbal Tea',
        oolong: 'Oolong Tea',
        white: 'White Tea',
        puerh: 'Pu-erh Tea'
      }
      return categoryNames[categoryFromUrl] || categoryFromUrl
    }
    if (searchFromUrl) {
      return `Search: "${searchFromUrl}"`
    }
    return 'All Teas'
  }

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'popular', label: 'Most Popular' },
    { value: 'rating', label: 'Highest Rated' }
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            {getCategoryTitle()}
          </h1>
          <p className="text-gray-500 mt-1">
            {loading ? 'Loading...' : `${products.length} products found`}
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Mobile Filter Button */}
          <button
            onClick={() => setIsFilterOpen(true)}
            className="md:hidden flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <Filter className="w-4 h-4" />
            Filters
          </button>

          {/* Sort Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowSortDropdown(!showSortDropdown)}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-sm font-medium"
            >
              Sort: {sortOptions.find(s => s.value === sortOption)?.label || 'Newest First'}
              <ChevronDown className={`w-4 h-4 transition-transform ${showSortDropdown ? 'rotate-180' : ''}`} />
            </button>
            
            {showSortDropdown && (
              <>
                <div 
                  className="fixed inset-0 z-10"
                  onClick={() => setShowSortDropdown(false)}
                />
                <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-xl z-20 py-1">
                  {sortOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleSortChange(option.value)}
                      className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors ${
                        sortOption === option.value ? 'text-amber-600 font-medium bg-amber-50' : 'text-gray-700'
                      }`}
                    >
                      {option.label}
                      {sortOption === option.value && (
                        <span className="float-right">✓</span>
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* View Toggle */}
          <div className="flex border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 transition-colors ${
                viewMode === 'grid' 
                  ? 'bg-amber-500 text-white' 
                  : 'bg-white text-gray-500 hover:bg-gray-50'
              }`}
            >
              <Grid3x3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 transition-colors ${
                viewMode === 'list' 
                  ? 'bg-amber-500 text-white' 
                  : 'bg-white text-gray-500 hover:bg-gray-50'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Active Filters Display */}
      {(filters.category || filters.roastLevel?.length > 0 || filters.origin?.length > 0 || 
        filters.grindType?.length > 0 || filters.caffeine?.length > 0 || 
        filters.priceRange?.[0] > 0 || filters.priceRange?.[1] < 100) && (
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="text-sm text-gray-500 mr-2">Active Filters:</span>
          
          {filters.category && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm">
              {filters.category}
              <button onClick={() => handleFilterChange({ ...filters, category: '' })}>
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          
          {filters.roastLevel?.map((roast) => (
            <span key={roast} className="inline-flex items-center gap-1 px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm">
              {roast}
              <button onClick={() => handleFilterChange({ 
                ...filters, 
                roastLevel: filters.roastLevel.filter(r => r !== roast) 
              })}>
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
          
          {filters.origin?.map((origin) => (
            <span key={origin} className="inline-flex items-center gap-1 px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm">
              {origin}
              <button onClick={() => handleFilterChange({ 
                ...filters, 
                origin: filters.origin.filter(o => o !== origin) 
              })}>
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
          
          {(filters.priceRange?.[0] > 0 || filters.priceRange?.[1] < 100) && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm">
              ${filters.priceRange[0]} - ${filters.priceRange[1]}
              <button onClick={() => handleFilterChange({ ...filters, priceRange: [0, 100] })}>
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          
          <button
            onClick={clearAllFilters}
            className="text-sm text-red-500 hover:text-red-600 font-medium"
          >
            Clear All
          </button>
        </div>
      )}

      {/* Products Grid */}
      <div className="flex gap-8">
        {/* Desktop Filter Sidebar */}
        <div className="hidden md:block w-64 flex-shrink-0">
          <FilterSidebar 
            filters={filters}
            onFilterChange={handleFilterChange}
            isOpen={isFilterOpen}
            onClose={() => setIsFilterOpen(false)}
          />
        </div>

        {/* Products */}
        <div className="flex-1">
          {loading ? (
            <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'} gap-6`}>
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-gray-100 rounded-xl h-80 animate-pulse" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h2 className="text-2xl font-bold mb-2">No Products Found</h2>
              <p className="text-gray-500 mb-6">
                {categoryFromUrl 
                  ? `No products found in "${categoryFromUrl}" category.` 
                  : 'Try adjusting your filters or search terms.'}
              </p>
              <button
                onClick={clearAllFilters}
                className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-lg transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <>
              <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'} gap-6`}>
                {products.map((product) => (
                  viewMode === 'grid' ? (
                    <ProductCard key={product.id} product={product} />
                  ) : (
                    <ProductCardListView key={product.id} product={product} />
                  )
                ))}
              </div>

              {/* Pagination */}
              {pagination.totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  
                  {[...Array(pagination.totalPages)].map((_, i) => {
                    const page = i + 1
                    // Show first, last, current, and pages around current
                    if (
                      page === 1 ||
                      page === pagination.totalPages ||
                      (page >= currentPage - 1 && page <= currentPage + 1)
                    ) {
                      return (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`px-4 py-2 rounded-lg transition-colors ${
                            currentPage === page
                              ? 'bg-amber-500 text-white'
                              : 'border border-gray-200 hover:bg-gray-50'
                          }`}
                        >
                          {page}
                        </button>
                      )
                    } else if (page === currentPage - 2 || page === currentPage + 2) {
                      return <span key={page} className="px-2">...</span>
                    }
                    return null
                  })}
                  
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === pagination.totalPages}
                    className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <FilterSidebar 
        filters={filters}
        onFilterChange={handleFilterChange}
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
      />
    </div>
  )
}

// List View Product Card
const ProductCardListView = ({ product }) => {
  const productLink = product.slug || product.id
  
  return (
    <Link 
      to={`/products/${productLink}`}
      className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-amber-400 transition-all hover:shadow-lg flex flex-col sm:flex-row"
    >
      <div className="sm:w-48 h-48 bg-gray-100 overflow-hidden flex-shrink-0">
        <img
          src={product.images?.[0] || 'https://via.placeholder.com/200x200/5B4B3A/FFFFFF?text=Tea'}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/200x200/5B4B3A/FFFFFF?text=Tea'
          }}
        />
      </div>
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-semibold text-gray-800 group-hover:text-amber-600 transition-colors">
            {product.name}
          </h3>
          {product.category && (
            <p className="text-xs text-gray-400 uppercase tracking-wider mt-1">
              {product.category}
            </p>
          )}
          <p className="text-sm text-gray-500 mt-2 line-clamp-2">
            {product.shortDesc || product.description || 'Premium quality tea'}
          </p>
        </div>
        <div className="flex items-center justify-between mt-4">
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
      </div>
    </Link>
  )
}

export default Products