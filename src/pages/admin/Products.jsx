// src/pages/admin/Products.jsx
import { useState, useEffect } from 'react'
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore'
import { db } from '../../firebase/config'
import { uploadMultipleToCloudinary } from '../../utils/cloudinary'
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  EyeOff,
  Search,
  X,
  Upload,
  Loader,
  Package,
  RefreshCw
} from 'lucide-react'

const AdminProducts = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [uploading, setUploading] = useState(false)
  const [updatingSlugs, setUpdatingSlugs] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    shortDesc: '',
    price: '',
    comparePrice: '',
    inventory: '',
    category: '',
    roastLevel: '',
    origin: '',
    grindType: '',
    caffeine: '',
    isActive: true,
    isFeatured: false
  })
  const [imageFiles, setImageFiles] = useState([])
  const [imagePreviews, setImagePreviews] = useState([])
  const [error, setError] = useState('')

  // Generate slug from name
  const generateSlug = (name) => {
    if (!name) return ''
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
  }

  // Fetch products
  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const snapshot = await getDocs(collection(db, 'products'))
      const productsData = snapshot.docs.map(d => ({ id: d.id, ...d.data() }))
      setProducts(productsData)
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  // Update existing products with slugs
  const updateExistingProductsWithSlugs = async () => {
    if (!confirm('This will add slugs to all products without one. Continue?')) return
    
    setUpdatingSlugs(true)
    try {
      const snapshot = await getDocs(collection(db, 'products'))
      const productsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      
      let updatedCount = 0
      
      for (const product of productsData) {
        if (!product.slug) {
          const slug = generateSlug(product.name)
          await updateDoc(doc(db, 'products', product.id), {
            slug: slug
          })
          updatedCount++
          console.log(`Updated: ${product.name} -> ${slug}`)
        }
      }
      
      alert(`✅ Updated ${updatedCount} products with slugs!`)
      await fetchProducts()
    } catch (error) {
      console.error('Error updating products:', error)
      alert('Failed to update products: ' + error.message)
    } finally {
      setUpdatingSlugs(false)
    }
  }

  // Handle form input change
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  // Handle image selection
  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files)
    if (files.length + imageFiles.length > 5) {
      setError('Maximum 5 images allowed')
      return
    }
    
    setImageFiles(prev => [...prev, ...files])
    
    const newPreviews = files.map(file => URL.createObjectURL(file))
    setImagePreviews(prev => [...prev, ...newPreviews])
    setError('')
  }

  // Remove image
  const removeImage = (index) => {
    setImageFiles(prev => prev.filter((_, i) => i !== index))
    URL.revokeObjectURL(imagePreviews[index])
    setImagePreviews(prev => prev.filter((_, i) => i !== index))
  }

  // Upload images to Cloudinary (FREE)
  const uploadImages = async (files) => {
    try {
      setUploadProgress(0)
      
      // Simulate progress for each file
      const totalFiles = files.length
      let uploaded = 0
      
      const urls = []
      for (const file of files) {
        const url = await uploadMultipleToCloudinary([file])
        urls.push(url[0])
        uploaded++
        setUploadProgress(Math.round((uploaded / totalFiles) * 100))
      }
      
      return urls
    } catch (error) {
      console.error('Upload error:', error)
      // Return placeholder if upload fails
      return ['https://via.placeholder.com/400x400/5B4B3A/FFFFFF?text=Product']
    }
  }

  // Add product
  const handleAddProduct = async (e) => {
    e.preventDefault()
    setUploading(true)
    setError('')
    setUploadProgress(0)
    
    try {
      let imageUrls = []
      if (imageFiles.length > 0) {
        imageUrls = await uploadImages(imageFiles)
      } else {
        imageUrls = ['https://via.placeholder.com/400x400/5B4B3A/FFFFFF?text=Product']
      }

      const slug = generateSlug(formData.name)
      
      const productData = {
        name: formData.name,
        slug: slug,
        description: formData.description || '',
        shortDesc: formData.shortDesc || '',
        price: parseFloat(formData.price),
        comparePrice: formData.comparePrice ? parseFloat(formData.comparePrice) : null,
        inventory: parseInt(formData.inventory) || 0,
        category: formData.category || '',
        roastLevel: formData.roastLevel || '',
        origin: formData.origin || '',
        grindType: formData.grindType || '',
        caffeine: formData.caffeine || '',
        images: imageUrls,
        isActive: formData.isActive !== undefined ? formData.isActive : true,
        isFeatured: formData.isFeatured || false,
        rating: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }

      await addDoc(collection(db, 'products'), productData)
      await fetchProducts()
      resetForm()
      setShowForm(false)
      alert('✅ Product added successfully!')
    } catch (error) {
      console.error('Error adding product:', error)
      setError(`Failed to add product: ${error.message}`)
    } finally {
      setUploading(false)
      setUploadProgress(0)
    }
  }

  // Edit product
  const handleEditProduct = async (e) => {
    e.preventDefault()
    setUploading(true)
    setError('')
    setUploadProgress(0)
    
    try {
      let imageUrls = editingProduct.images || []
      
      if (imageFiles.length > 0) {
        const newUrls = await uploadImages(imageFiles)
        imageUrls = [...imageUrls, ...newUrls]
      }

      const slug = generateSlug(formData.name)
      
      const productData = {
        name: formData.name,
        slug: slug,
        description: formData.description || '',
        shortDesc: formData.shortDesc || '',
        price: parseFloat(formData.price),
        comparePrice: formData.comparePrice ? parseFloat(formData.comparePrice) : null,
        inventory: parseInt(formData.inventory) || 0,
        category: formData.category || '',
        roastLevel: formData.roastLevel || '',
        origin: formData.origin || '',
        grindType: formData.grindType || '',
        caffeine: formData.caffeine || '',
        images: imageUrls,
        isActive: formData.isActive !== undefined ? formData.isActive : true,
        isFeatured: formData.isFeatured || false,
        updatedAt: new Date().toISOString()
      }

      await updateDoc(doc(db, 'products', editingProduct.id), productData)
      await fetchProducts()
      resetForm()
      setShowForm(false)
      setEditingProduct(null)
      alert('✅ Product updated successfully!')
    } catch (error) {
      console.error('Error updating product:', error)
      setError(`Failed to update product: ${error.message}`)
    } finally {
      setUploading(false)
      setUploadProgress(0)
    }
  }

  // Delete product
  const handleDeleteProduct = async (id) => {
    if (!confirm('Are you sure you want to delete this product?')) return
    
    try {
      await deleteDoc(doc(db, 'products', id))
      await fetchProducts()
      alert('✅ Product deleted successfully!')
    } catch (error) {
      console.error('Error deleting product:', error)
      alert('Failed to delete product')
    }
  }

  // Toggle product status
  const toggleProductStatus = async (id, currentStatus) => {
    try {
      await updateDoc(doc(db, 'products', id), {
        isActive: !currentStatus,
        updatedAt: new Date().toISOString()
      })
      await fetchProducts()
    } catch (error) {
      console.error('Error toggling product:', error)
    }
  }

  // Reset form
  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      shortDesc: '',
      price: '',
      comparePrice: '',
      inventory: '',
      category: '',
      roastLevel: '',
      origin: '',
      grindType: '',
      caffeine: '',
      isActive: true,
      isFeatured: false
    })
    setImageFiles([])
    setImagePreviews([])
    setError('')
    setUploadProgress(0)
  }

  // Edit button handler
  const handleEditClick = (product) => {
    setEditingProduct(product)
    setFormData({
      name: product.name || '',
      description: product.description || '',
      shortDesc: product.shortDesc || '',
      price: product.price || '',
      comparePrice: product.comparePrice || '',
      inventory: product.inventory || '',
      category: product.category || '',
      roastLevel: product.roastLevel || '',
      origin: product.origin || '',
      grindType: product.grindType || '',
      caffeine: product.caffeine || '',
      isActive: product.isActive !== undefined ? product.isActive : true,
      isFeatured: product.isFeatured || false
    })
    setImagePreviews(product.images ? product.images.map(url => url) : [])
    setShowForm(true)
  }

  // Filter products
  const filteredProducts = products.filter(p => 
    p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">Products</h1>
          <p className="text-sm text-slate-500 mt-1">Manage your product inventory</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={updateExistingProductsWithSlugs}
            disabled={updatingSlugs}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${updatingSlugs ? 'animate-spin' : ''}`} />
            {updatingSlugs ? 'Updating...' : 'Fix Missing Slugs'}
          </button>
          <button 
            onClick={() => {
              resetForm()
              setEditingProduct(null)
              setShowForm(true)
            }}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-medium transition-colors shadow-sm hover:shadow"
          >
            <Plus className="w-4 h-4" />
            Add Product
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 placeholder-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100 transition-all"
        />
      </div>

      {/* Product Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <Loader className="w-10 h-10 text-amber-500 animate-spin mx-auto mb-3" />
              <p className="text-slate-500">Loading products...</p>
            </div>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">No products found</p>
            <button
              onClick={() => {
                resetForm()
                setEditingProduct(null)
                setShowForm(true)
              }}
              className="mt-4 text-amber-600 hover:text-amber-700 font-medium"
            >
              Add your first product
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Product
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider hidden sm:table-cell">
                    Category
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider hidden md:table-cell">
                    Stock
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider hidden lg:table-cell">
                    Status
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 sm:px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.images?.[0] || '/placeholder.jpg'}
                          alt={product.name}
                          className="w-10 h-10 rounded-lg object-cover border border-slate-200"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/40x40/5B4B3A/FFFFFF?text=T'
                          }}
                        />
                        <div>
                          <p className="text-sm font-medium text-slate-700 line-clamp-1">
                            {product.name}
                          </p>
                          <p className="text-xs text-slate-400">
                            {product.slug ? `Slug: ${product.slug}` : '⚠️ Missing slug'}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-sm text-slate-600 hidden sm:table-cell">
                      {product.category || '-'}
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-sm font-medium text-slate-700">
                      ${product.price?.toFixed(2) || '0.00'}
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-sm text-slate-600 hidden md:table-cell">
                      <span className={product.inventory <= 10 ? 'text-red-500 font-medium' : ''}>
                        {product.inventory || 0}
                      </span>
                    </td>
                    <td className="px-4 sm:px-6 py-4 hidden lg:table-cell">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        product.isActive 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {product.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-4 sm:px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => toggleProductStatus(product.id, product.isActive)}
                          className="p-1.5 text-slate-400 hover:text-amber-600 transition-colors"
                          title={product.isActive ? 'Deactivate' : 'Activate'}
                        >
                          {product.isActive ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                        <button
                          onClick={() => handleEditClick(product)}
                          className="p-1.5 text-slate-400 hover:text-amber-600 transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product.id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        
        {/* Footer */}
        {filteredProducts.length > 0 && (
          <div className="px-4 sm:px-6 py-3 border-t border-slate-200 bg-slate-50 flex justify-between items-center">
            <p className="text-sm text-slate-500">
              Showing {filteredProducts.length} of {products.length} products
            </p>
            <p className="text-xs text-slate-400">
              Images stored on Cloudinary (Free)
            </p>
          </div>
        )}
      </div>

      {/* Add/Edit Product Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/50 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full my-8">
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-slate-200 sticky top-0 bg-white rounded-t-xl">
              <h2 className="text-xl font-bold text-slate-800">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                onClick={() => {
                  setShowForm(false)
                  setEditingProduct(null)
                  resetForm()
                }}
                className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <form onSubmit={editingProduct ? handleEditProduct : handleAddProduct} className="p-4 sm:p-6 space-y-4">
              {/* Upload Progress */}
              {uploading && uploadProgress > 0 && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-blue-700">Uploading to Cloudinary...</span>
                    <span className="text-sm font-medium text-blue-700">{uploadProgress}%</span>
                  </div>
                  <div className="w-full bg-blue-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              {/* Basic Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100"
                  />
                  {formData.name && (
                    <p className="text-xs text-slate-400 mt-1">
                      Slug: {generateSlug(formData.name)}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Category *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100"
                  >
                    <option value="">Select Category</option>
                    <option value="green">Green Tea</option>
                    <option value="black">Black Tea</option>
                    <option value="herbal">Herbal Tea</option>
                    <option value="oolong">Oolong Tea</option>
                    <option value="white">White Tea</option>
                    <option value="puerh">Pu-erh Tea</option>
                  </select>
                </div>
              </div>

              {/* Short Description */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Short Description *
                </label>
                <input
                  type="text"
                  name="shortDesc"
                  value={formData.shortDesc}
                  onChange={handleInputChange}
                  required
                  placeholder="Brief description for product card"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100"
                />
              </div>

              {/* Full Description */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Full Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Detailed product description"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100 resize-y"
                />
              </div>

              {/* Pricing */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Price * ($)
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    required
                    min="0"
                    step="0.01"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Compare Price ($)
                  </label>
                  <input
                    type="number"
                    name="comparePrice"
                    value={formData.comparePrice}
                    onChange={handleInputChange}
                    min="0"
                    step="0.01"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100"
                  />
                </div>
              </div>

              {/* Inventory */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Inventory / Stock *
                </label>
                <input
                  type="number"
                  name="inventory"
                  value={formData.inventory}
                  onChange={handleInputChange}
                  required
                  min="0"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100"
                />
              </div>

              {/* Product Attributes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Roast Level
                  </label>
                  <select
                    name="roastLevel"
                    value={formData.roastLevel}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100"
                  >
                    <option value="">Select Roast</option>
                    <option value="light">Light Roast</option>
                    <option value="medium">Medium Roast</option>
                    <option value="dark">Dark Roast</option>
                    <option value="espresso">Espresso Roast</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Grind Type
                  </label>
                  <select
                    name="grindType"
                    value={formData.grindType}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100"
                  >
                    <option value="">Select Grind</option>
                    <option value="whole-bean">Whole Bean</option>
                    <option value="coarse">Coarse</option>
                    <option value="medium">Medium</option>
                    <option value="fine">Fine</option>
                    <option value="extra-fine">Extra Fine</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Origin
                  </label>
                  <select
                    name="origin"
                    value={formData.origin}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100"
                  >
                    <option value="">Select Origin</option>
                    <option value="Ethiopia">Ethiopia</option>
                    <option value="Colombia">Colombia</option>
                    <option value="Brazil">Brazil</option>
                    <option value="Guatemala">Guatemala</option>
                    <option value="Kenya">Kenya</option>
                    <option value="Costa Rica">Costa Rica</option>
                    <option value="Indonesia">Indonesia</option>
                    <option value="Vietnam">Vietnam</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Caffeine Level
                  </label>
                  <select
                    name="caffeine"
                    value={formData.caffeine}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100"
                  >
                    <option value="">Select Caffeine</option>
                    <option value="decaf">Decaf</option>
                    <option value="low">Low Caffeine</option>
                    <option value="regular">Regular</option>
                    <option value="high">High Caffeine</option>
                  </select>
                </div>
              </div>

              {/* Images */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Product Images (Max 5)
                </label>
                <div className="flex flex-wrap gap-3 mb-3">
                  {imagePreviews.map((preview, index) => (
                    <div key={index} className="relative w-20 h-20 rounded-lg overflow-hidden border border-slate-200">
                      <img
                        src={preview}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute top-1 right-1 p-0.5 bg-red-500 text-white rounded-full hover:bg-red-600"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  {imagePreviews.length < 5 && (
                    <label className="w-20 h-20 flex items-center justify-center border-2 border-dashed border-slate-300 rounded-lg cursor-pointer hover:border-amber-500 transition-colors">
                      <Upload className="w-6 h-6 text-slate-400" />
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleImageSelect}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
                <p className="text-xs text-slate-500">
                  {imageFiles.length} of 5 images selected
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Images will be uploaded to Cloudinary (Free)
                </p>
              </div>

              {/* Status Toggles */}
              <div className="flex flex-wrap gap-4 pt-2">
                <label className="flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    name="isActive"
                    checked={formData.isActive}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-amber-600 rounded border-slate-300 focus:ring-amber-500"
                  />
                  Active
                </label>
                <label className="flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    name="isFeatured"
                    checked={formData.isFeatured}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-amber-600 rounded border-slate-300 focus:ring-amber-500"
                  />
                  Featured
                </label>
              </div>

              {/* Form Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-200">
                <button
                  type="submit"
                  disabled={uploading}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50"
                >
                  {uploading ? (
                    <>
                      <Loader className="w-4 h-4 animate-spin" />
                      {editingProduct ? 'Updating...' : 'Adding...'}
                    </>
                  ) : (
                    <>
                      {editingProduct ? 'Update Product' : 'Add Product'}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false)
                    setEditingProduct(null)
                    resetForm()
                  }}
                  className="px-4 py-2.5 border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminProducts