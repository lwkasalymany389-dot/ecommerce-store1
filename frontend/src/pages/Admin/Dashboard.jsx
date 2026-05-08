import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useQuery } from 'react-query'
import { 
  ShoppingCart, 
  Users, 
  Package, 
  DollarSign,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'

const Dashboard = () => {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()

  // Fetch real data from API
  const { data: statsData, isLoading: statsLoading } = useQuery(
    'dashboard-stats',
    async () => {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost/ecommerce-store1/backend/public/api/v1/admin/dashboard/stats', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      const data = await response.json()
      console.log('Dashboard stats:', data)
      return data
    },
    { refetchInterval: 60000 } // Refetch every minute
  )

  const { data: ordersData } = useQuery(
    'recent-orders',
    async () => {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost/ecommerce-store1/backend/public/api/v1/admin/orders/all?per_page=5', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      const data = await response.json()
      console.log('Recent orders:', data)
      return data
    },
    { refetchInterval: 60000 }
  )

  const { data: productsData } = useQuery(
    'top-products',
    async () => {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost/ecommerce-store1/backend/public/api/v1/admin/products?per_page=5', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      const data = await response.json()
      console.log('Top products:', data)
      return data
    },
    { refetchInterval: 60000 }
  )

  const { data: usersData } = useQuery(
    'total-users',
    async () => {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost/ecommerce-store1/backend/public/api/v1/admin/users', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      const data = await response.json()
      console.log('Users data:', data)
      return data
    },
    { refetchInterval: 60000 }
  )

  // Calculate stats from real data
  const stats = [
    { 
      title: t('admin.totalOrders'), 
      value: ordersData?.data?.orders?.length || 0,
      change: statsData?.data?.growth?.daily > 0 ? `+${statsData?.data?.growth?.daily.toFixed(1)}%` : `${statsData?.data?.growth?.daily.toFixed(1)}%`,
      trend: statsData?.data?.growth?.daily >= 0 ? 'up' : 'down',
      icon: ShoppingCart,
      color: 'bg-blue-500'
    },
    { 
      title: t('admin.totalRevenue'), 
      value: `$${(statsData?.data?.month?.revenue || 0).toFixed(2)}`,
      change: statsData?.data?.growth?.monthly > 0 ? `+${statsData?.data?.growth?.monthly.toFixed(1)}%` : `${statsData?.data?.growth?.monthly.toFixed(1)}%`,
      trend: statsData?.data?.growth?.monthly >= 0 ? 'up' : 'down',
      icon: DollarSign,
      color: 'bg-green-500'
    },
    {
      title: t('admin.totalCustomers'),
      value: usersData?.data?.users?.length || 0,
      change: '+5%',
      trend: 'up',
      icon: Users,
      color: 'bg-indigo-500'
    },
    { 
      title: t('admin.totalProducts'), 
      value: productsData?.data?.products?.length || 0,
      change: '0%',
      trend: 'up',
      icon: Package,
      color: 'bg-orange-500'
    },
  ]

  const recentOrders = ordersData?.data?.orders?.slice(0, 5) || []

  const topProducts = productsData?.data?.products?.slice(0, 5) || []

  return (
    <div>
      {/* Header */}
      <div className="mb-8 sm:mb-10">
        <div className="bg-gradient-to-r from-slate-700 via-indigo-700 to-purple-700 rounded-2xl shadow-xl p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
              {t('admin.dashboard')}
            </h1>
            <p className="text-white/80 text-sm sm:text-base">
              {t('admin.welcomeMessage') || 'Welcome to your admin dashboard'}
            </p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 border border-gray-100 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-indigo-700 transform hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                    {stat.title}
                  </p>
                  <p className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </p>
                  <div className="flex items-center mt-3">
                    {stat.trend === 'up' ? (
                      <div className="flex items-center gap-1 bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded-full">
                        <ArrowUpRight className="w-4 h-4 text-green-600 dark:text-green-400" />
                        <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                          {stat.change}
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 bg-red-100 dark:bg-red-900/30 px-2 py-1 rounded-full">
                        <ArrowDownRight className="w-4 h-4 text-red-600 dark:text-red-400" />
                        <span className="text-sm font-semibold text-red-600 dark:text-red-400">
                          {stat.change}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                <div className={`w-14 h-14 ${stat.color} rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Charts & Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* Recent Orders */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
          <div className="p-6 border-b dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                {t('admin.recentOrders')}
              </h3>
              <Link
                to="/admin/orders"
                className="inline-flex items-center space-x-1 rtl:space-x-reverse text-indigo-600 hover:text-indigo-700 text-sm font-semibold transition-colors"
              >
                {t('common.viewAll')}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-50 to-indigo-50 dark:from-gray-700 dark:to-indigo-900/30">
                <tr>
                  <th className="px-6 py-4 text-left rtl:text-right text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    {t('orders.orderNumber')}
                  </th>
                  <th className="px-6 py-4 text-left rtl:text-right text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    {t('common.customer')}
                  </th>
                  <th className="px-6 py-4 text-left rtl:text-right text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    {t('common.amount')}
                  </th>
                  <th className="px-6 py-4 text-left rtl:text-right text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    {t('common.status')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {recentOrders.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-16 text-center text-gray-500 dark:text-gray-400">
                      <p className="text-lg font-semibold">{t('admin.noOrdersYet')}</p>
                    </td>
                  </tr>
                ) : (
                  recentOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-bold text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
                          {order.order_number}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                        {order.user?.name || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-indigo-600 dark:text-indigo-400">
                        ${Number(order.total || 0).toFixed(2)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-3 py-1 text-xs font-bold rounded-full ${
                          order.status === 'delivered'
                            ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-sm'
                            : order.status === 'pending'
                            ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-sm'
                            : order.status === 'processing'
                            ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-sm'
                            : order.status === 'shipped'
                            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-sm'
                            : 'bg-gradient-to-r from-gray-500 to-slate-500 text-white shadow-sm'
                        }`}>
                          {t(`orderStatus.${order.status}`) || order.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
          <div className="p-6 border-b dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                {t('admin.topProducts')}
              </h3>
              <Link
                to="/admin/products"
                className="inline-flex items-center space-x-1 rtl:space-x-reverse text-indigo-600 hover:text-indigo-700 text-sm font-semibold transition-colors"
              >
                {t('common.viewAll')}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              {topProducts.length === 0 ? (
                <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                  {t('admin.noProductsYet')}
                </p>
              ) : (
                topProducts.map((product, index) => (
                  <div key={product.id || index} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-200">
                    <div className="flex items-center space-x-3 rtl:space-x-reverse">
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        index === 0
                          ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-white'
                          : index === 1
                          ? 'bg-gradient-to-r from-gray-300 to-gray-400 text-white'
                          : index === 2
                          ? 'bg-gradient-to-r from-orange-300 to-orange-400 text-white'
                          : 'bg-gradient-to-r from-indigo-200 to-indigo-300 text-indigo-700'
                      }`}>
                        {index + 1}
                      </span>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          {i18n.language === 'ar' ? product?.name_ar || product?.name : product?.name_en || product?.name}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {product.stock || 0} {t('common.inStock')}
                        </p>
                      </div>
                    </div>
                    <span className="font-bold text-indigo-600 dark:text-indigo-400 text-sm">
                      ${Number(product.price || 0).toFixed(2)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
