import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useQuery } from 'react-query'
import { ordersAPI } from '@services/api'
import { useAuthStore } from '@store/authStore'
import { 
  Package, 
  Calendar, 
  DollarSign, 
  Eye, 
  ChevronRight,
  Truck,
  CheckCircle,
  Clock,
  XCircle
} from 'lucide-react'

const Orders = () => {
  const { t } = useTranslation()
  const { user, token, isAdmin } = useAuthStore()
  const isUserAdmin = isAdmin()

  console.log('User from store:', user)
  console.log('Is admin from store:', isUserAdmin)

  const { data: ordersData, isLoading } = useQuery(
    'orders',
    () => {
      if (isUserAdmin) {
        console.log('Fetching admin orders...')
        return fetch('http://localhost/ecommerce-store1/backend/public/api/v1/admin/orders/all', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }).then(res => res.json()).then(data => {
          console.log('Admin orders data:', data)
          return data.data
        })
      } else {
        console.log('Fetching user orders...')
        return ordersAPI.getOrders().then(res => res.data.data)
      }
    },
    { staleTime: 0 }
  )

  const orders = ordersData?.orders || []
  console.log('Orders:', orders)

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />
      case 'processing':
        return <Package className="w-5 h-5 text-blue-500" />
      case 'shipped':
        return <Truck className="w-5 h-5 text-purple-500" />
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-red-500" />
      default:
        return <Package className="w-5 h-5 text-gray-500" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'processing':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
      case 'shipped':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400'
      case 'delivered':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400'
    }
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
          <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-slate-700 via-indigo-700 to-purple-700 text-white py-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-white/5 rounded-full blur-3xl"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-2xl">
              <Package className="w-8 h-8" />
            </div>
            <div>
              <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-2">
                {orders.length} {t('orders.orders')}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold">
                {t('orders.myOrders')}
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">

      {orders.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <Package className="w-12 h-12 text-indigo-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            {t('orders.noOrdersFound')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            {t('orders.emptyMessage') || 'You have no orders yet. Start shopping!'}
          </p>
          <Link
            to="/products"
            className="inline-flex items-center space-x-2 rtl:space-x-reverse px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-full hover:shadow-lg transition-all transform hover:scale-105"
          >
            <span>{t('products.products')}</span>
            <ChevronRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border-2 border-indigo-200 dark:border-indigo-500">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30">
                <tr>
                  <th className="px-6 py-4 text-left rtl:text-right text-sm font-bold text-indigo-900 dark:text-indigo-100 uppercase tracking-wider">
                    {t('orders.orderNumber')}
                  </th>
                  <th className="px-6 py-4 text-left rtl:text-right text-sm font-bold text-indigo-900 dark:text-indigo-100 uppercase tracking-wider">
                    {t('orders.orderDate')}
                  </th>
                  <th className="px-6 py-4 text-left rtl:text-right text-sm font-bold text-indigo-900 dark:text-indigo-100 uppercase tracking-wider">
                    {t('orders.orderStatus')}
                  </th>
                  <th className="px-6 py-4 text-left rtl:text-right text-sm font-bold text-indigo-900 dark:text-indigo-100 uppercase tracking-wider">
                    {t('cart.discount')}
                  </th>
                  <th className="px-6 py-4 text-left rtl:text-right text-sm font-bold text-indigo-900 dark:text-indigo-100 uppercase tracking-wider">
                    {t('orders.orderTotal')}
                  </th>
                  <th className="px-6 py-4 text-left rtl:text-right text-sm font-bold text-indigo-900 dark:text-indigo-100 uppercase tracking-wider">
                    {t('common.actions')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-indigo-100 dark:divide-indigo-800">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-bold bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                        {order.order_number}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                      {new Date(order.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center space-x-2 rtl:space-x-reverse px-4 py-2 text-xs font-bold rounded-full ${getStatusColor(order.status)} shadow-sm`}>
                        {getStatusIcon(order.status)}
                        <span>{t(`orders.${order.status}`) || order.status}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600 dark:text-green-400">
                      {order.discount ? `-$${(parseFloat(order.discount) || 0).toFixed(2)}` : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                      ${(parseFloat(order.total) || 0).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Link
                        to={`/orders/${order.order_number}`}
                        className="inline-flex items-center space-x-2 rtl:space-x-reverse px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-sm font-semibold rounded-full hover:shadow-lg transition-all transform hover:scale-105"
                      >
                        <Eye className="w-4 h-4" />
                        <span>{t('common.view')}</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      </div>
    </div>
  )
}

export default Orders
