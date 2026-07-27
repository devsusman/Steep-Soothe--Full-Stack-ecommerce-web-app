import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { subscribeToOrders } from '../../redux/slices/orderSlice'
import { Package, Truck, CheckCircle, Clock, ChevronRight } from 'lucide-react'

const statusConfig = {
  pending: { label: 'Pending', icon: Clock, color: 'text-yellow-400', bg: 'bg-yellow-900/30' },
  confirmed: { label: 'Confirmed', icon: CheckCircle, color: 'text-blue-400', bg: 'bg-blue-900/30' },
  shipped: { label: 'Shipped', icon: Truck, color: 'text-purple-400', bg: 'bg-purple-900/30' },
  delivered: { label: 'Delivered', icon: Package, color: 'text-green-400', bg: 'bg-green-900/30' },
  cancelled: { label: 'Cancelled', icon: Clock, color: 'text-red-400', bg: 'bg-red-900/30' }
}

const MyOrders = () => {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const { items: orders } = useSelector((state) => state.orders)

  useEffect(() => {
    if (user?.uid) {
      const unsubscribe = dispatch(subscribeToOrders(user.uid))
      return () => unsubscribe()
    }
  }, [user, dispatch])

  if (orders.length === 0) {
    return (
      <div className="text-center py-20">
        <Package className="w-16 h-16 text-text-muted mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">No Orders Yet</h2>
        <p className="text-text-muted mb-6">Start shopping to see your orders here.</p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg"
        >
          Browse Products
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>

      <div className="space-y-4">
        {orders.map((order) => {
          const status = statusConfig[order.status] || statusConfig.pending
          const StatusIcon = status.icon

          return (
            <div
              key={order.id}
              className="bg-bg-card border border-border rounded-xl p-6 hover:border-primary-light transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div>
                  <p className="text-sm text-text-muted mb-1">Order #{order.orderNumber}</p>
                  <p className="text-sm text-text-muted">
                    {order.createdAt?.toDate?.().toLocaleDateString() || 'N/A'}
                  </p>
                </div>
                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${status.bg}`}>
                  <StatusIcon className={`w-4 h-4 ${status.color}`} />
                  <span className={`text-sm font-medium ${status.color}`}>{status.label}</span>
                </div>
              </div>

              {/* Items */}
              <div className="space-y-3 mb-4">
                {order.items?.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <img
                      src={item.image || '/placeholder.jpg'}
                      alt={item.name}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-text-muted">
                        Qty: {item.quantity}
                        {item.variant && ` • ${item.variant}`}
                      </p>
                    </div>
                    <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              {/* Total & Tracking */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-border">
                <div>
                  <p className="text-sm text-text-muted">Total</p>
                  <p className="text-xl font-bold text-accent">${order.pricing?.total?.toFixed(2)}</p>
                </div>
                {order.trackingNumber && (
                  <div className="text-right">
                    <p className="text-sm text-text-muted">Tracking</p>
                    <p className="font-mono text-sm">{order.trackingNumber}</p>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default MyOrders