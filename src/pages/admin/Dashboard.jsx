// src/pages/admin/Dashboard.jsx
import { useEffect, useState } from 'react'
import { collection, getDocs, query, where, orderBy, limit } from 'firebase/firestore'
import { db } from '../../firebase/config'
import { 
  ShoppingBag, 
  DollarSign, 
  Users, 
  Package,
  AlertTriangle,
  Clock,
  TrendingUp,
  TrendingDown
} from 'lucide-react'

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    totalUsers: 0,
    totalProducts: 0,
    lowStockProducts: [],
    recentOrders: [],
    monthlyRevenue: 0,
    monthlyOrders: 0,
    revenueChange: 0,
    ordersChange: 0
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      setError(null)

      // Get current date for monthly calculations
      const now = new Date()
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
      const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1)

      // Fetch all orders
      const ordersSnapshot = await getDocs(collection(db, 'orders'))
      const allOrders = ordersSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))

      // Fetch users
      const usersSnapshot = await getDocs(collection(db, 'users'))
      const totalUsers = usersSnapshot.size

      // Fetch products
      const productsSnapshot = await getDocs(collection(db, 'products'))
      const allProducts = productsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))

      // Calculate total revenue
      const totalRevenue = allOrders.reduce((sum, order) => {
        const orderTotal = order.pricing?.total || order.totalAmount || 0
        return sum + orderTotal
      }, 0)

      // Calculate monthly revenue and orders
      const monthlyOrders = allOrders.filter(order => {
        const orderDate = order.createdAt?.toDate?.() || new Date(order.createdAt)
        return orderDate >= startOfMonth
      })

      const monthlyRevenue = monthlyOrders.reduce((sum, order) => {
        const orderTotal = order.pricing?.total || order.totalAmount || 0
        return sum + orderTotal
      }, 0)

      // Calculate previous month for comparison
      const lastMonthOrders = allOrders.filter(order => {
        const orderDate = order.createdAt?.toDate?.() || new Date(order.createdAt)
        return orderDate >= startOfLastMonth && orderDate < startOfMonth
      })

      const lastMonthRevenue = lastMonthOrders.reduce((sum, order) => {
        const orderTotal = order.pricing?.total || order.totalAmount || 0
        return sum + orderTotal
      }, 0)

      // Calculate percentage changes
      const revenueChange = lastMonthRevenue > 0 
        ? ((monthlyRevenue - lastMonthRevenue) / lastMonthRevenue) * 100 
        : monthlyRevenue > 0 ? 100 : 0

      const ordersChange = lastMonthOrders.length > 0 
        ? ((monthlyOrders.length - lastMonthOrders.length) / lastMonthOrders.length) * 100 
        : monthlyOrders.length > 0 ? 100 : 0

      // Get low stock products
      const lowStockProducts = allProducts
        .filter(p => p.inventory <= 10 && p.inventory > 0 && p.isActive !== false)
        .sort((a, b) => a.inventory - b.inventory)

      // Get recent orders (last 5)
      const recentOrders = allOrders
        .sort((a, b) => {
          const dateA = a.createdAt?.toDate?.() || new Date(a.createdAt)
          const dateB = b.createdAt?.toDate?.() || new Date(b.createdAt)
          return dateB - dateA
        })
        .slice(0, 5)

      setStats({
        totalOrders: allOrders.length,
        totalRevenue,
        totalUsers,
        totalProducts: allProducts.length,
        lowStockProducts,
        recentOrders,
        monthlyRevenue,
        monthlyOrders: monthlyOrders.length,
        revenueChange,
        ordersChange
      })

    } catch (err) {
      console.error('Error fetching dashboard data:', err)
      setError('Failed to load dashboard data. Please refresh the page.')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500">Loading dashboard data...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-red-600">{error}</p>
          <button 
            onClick={fetchDashboardData}
            className="mt-4 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  const statCards = [
    {
      title: 'Total Revenue',
      value: `$${stats.totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: 'bg-green-500/10 text-green-500',
      border: 'border-green-500/20',
      change: stats.revenueChange,
      changeLabel: 'vs last month'
    },
    {
      title: 'Total Orders',
      value: stats.totalOrders,
      icon: ShoppingBag,
      color: 'bg-blue-500/10 text-blue-500',
      border: 'border-blue-500/20',
      change: stats.ordersChange,
      changeLabel: 'vs last month'
    },
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: Users,
      color: 'bg-purple-500/10 text-purple-500',
      border: 'border-purple-500/20',
      change: 0,
      changeLabel: 'All time'
    },
    {
      title: 'Total Products',
      value: stats.totalProducts,
      icon: Package,
      color: 'bg-orange-500/10 text-orange-500',
      border: 'border-orange-500/20',
      change: 0,
      changeLabel: 'In catalog'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Overview of your store's performance</p>
        </div>
        <button
          onClick={fetchDashboardData}
          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition-colors flex items-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div
              key={index}
              className={`bg-white rounded-xl border ${stat.border} p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-xs sm:text-sm text-gray-500 font-medium">{stat.title}</p>
                  <p className="text-xl sm:text-2xl font-bold text-gray-800 mt-1">
                    {stat.value}
                  </p>
                  {stat.change !== 0 && (
                    <div className="flex items-center gap-1 mt-1">
                      {stat.change > 0 ? (
                        <TrendingUp className="w-3 h-3 text-green-500" />
                      ) : (
                        <TrendingDown className="w-3 h-3 text-red-500" />
                      )}
                      <span className={`text-xs font-medium ${stat.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {stat.change > 0 ? '+' : ''}{stat.change.toFixed(1)}%
                      </span>
                      <span className="text-xs text-gray-400">{stat.changeLabel}</span>
                    </div>
                  )}
                </div>
                <div className={`p-2 sm:p-3 rounded-lg ${stat.color}`}>
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Monthly Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-500 mb-2">This Month</h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-amber-600">
                ${stats.monthlyRevenue.toFixed(2)}
              </p>
              <p className="text-sm text-gray-500">Revenue</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-blue-600">
                {stats.monthlyOrders}
              </p>
              <p className="text-sm text-gray-500">Orders</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-500 mb-2">Quick Stats</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Avg Order Value</p>
              <p className="text-lg font-bold text-gray-800">
                ${stats.totalOrders > 0 ? (stats.totalRevenue / stats.totalOrders).toFixed(2) : '0.00'}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Items in Stock</p>
              <p className="text-lg font-bold text-gray-800">
                {stats.totalProducts}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Low Stock Alert */}
      {stats.lowStockProducts.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 sm:p-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <h2 className="text-base sm:text-lg font-semibold text-red-700">
                ⚠️ Low Stock Alerts
              </h2>
              <p className="text-sm text-red-600 mt-1">
                {stats.lowStockProducts.length} products are running low on stock
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {stats.lowStockProducts.slice(0, 6).map((product) => (
                  <div
                    key={product.id}
                    className="bg-white/70 rounded-lg p-3 flex items-center justify-between border border-red-100"
                  >
                    <span className="text-sm font-medium text-gray-700 truncate">
                      {product.name}
                    </span>
                    <span className="text-sm font-bold text-red-500 whitespace-nowrap ml-2">
                      {product.inventory} left
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recent Orders */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-4 sm:px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-gray-500" />
            <h2 className="text-base sm:text-lg font-semibold text-gray-800">Recent Orders</h2>
          </div>
          <span className="text-sm text-gray-500">{stats.recentOrders.length} orders</span>
        </div>
        
        {stats.recentOrders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Order #
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">
                    Customer
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                    Status
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {stats.recentOrders.map((order) => {
                  const statusColors = {
                    pending: 'bg-yellow-100 text-yellow-800',
                    confirmed: 'bg-blue-100 text-blue-800',
                    processing: 'bg-blue-100 text-blue-800',
                    shipped: 'bg-purple-100 text-purple-800',
                    delivered: 'bg-green-100 text-green-800',
                    cancelled: 'bg-red-100 text-red-800'
                  }
                  return (
                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 sm:px-6 py-3 text-sm font-medium text-gray-700">
                        {order.orderNumber || `#${order.id.slice(0, 8)}`}
                      </td>
                      <td className="px-4 sm:px-6 py-3 text-sm text-gray-600 hidden sm:table-cell">
                        {order.userName || order.userEmail || 'Guest'}
                      </td>
                      <td className="px-4 sm:px-6 py-3 text-sm font-medium text-amber-600">
                        ${(order.pricing?.total || order.totalAmount || 0).toFixed(2)}
                      </td>
                      <td className="px-4 sm:px-6 py-3 hidden md:table-cell">
                        <span className={`px-2 py-1 text-xs rounded-full font-medium ${statusColors[order.status] || 'bg-gray-100 text-gray-800'}`}>
                          {order.status?.charAt(0).toUpperCase() + order.status?.slice(1) || 'Pending'}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-3 text-sm text-gray-500 hidden lg:table-cell">
                        {order.createdAt?.toDate?.()?.toLocaleDateString() || 
                         new Date(order.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center">
            <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No orders yet</p>
          </div>
        )}
      </div>
    </div>
  )
}

// Add RefreshCw icon import
const RefreshCw = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  </svg>
)

export default AdminDashboard   