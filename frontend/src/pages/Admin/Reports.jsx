import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { 
  Calendar, 
  TrendingUp, 
  DollarSign, 
  ShoppingCart, 
  Users,
  Download,
  Filter
} from 'lucide-react'
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts'

const Reports = () => {
  const { t } = useTranslation()
  const [period, setPeriod] = useState('daily')
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState(null)
  const [salesData, setSalesData] = useState([])
  const [categoryData, setCategoryData] = useState([])
  const [ordersData, setOrdersData] = useState([])

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']

  const statsCards = [
    {
      title: t('reports.totalRevenue'),
      value: stats?.summary?.total_revenue ? `$${Number(stats.summary.total_revenue).toFixed(2)}` : '$0',
      change: stats?.growth ? `+${stats.growth.toFixed(1)}%` : '+0%',
      icon: DollarSign,
      color: 'bg-green-500'
    },
    {
      title: t('reports.totalOrders'),
      value: stats?.summary?.total_orders || 0,
      change: stats?.growth ? `+${stats.growth.toFixed(1)}%` : '+0%',
      icon: ShoppingCart,
      color: 'bg-blue-500'
    },
    {
      title: t('reports.totalCustomers'),
      value: stats?.summary?.total_customers || 0,
      change: stats?.growth ? `+${stats.growth.toFixed(1)}%` : '+0%',
      icon: Users,
      color: 'bg-purple-500'
    },
    {
      title: t('reports.averageOrderValue'),
      value: stats?.summary?.average_order_value ? `$${Number(stats.summary.average_order_value).toFixed(2)}` : '$0',
      change: stats?.growth ? `+${stats.growth.toFixed(1)}%` : '+0%',
      icon: TrendingUp,
      color: 'bg-orange-500'
    },
  ]

  useEffect(() => {
    fetchReports()
  }, [period])

  const handleExport = () => {
    // Export data as CSV
    const csvContent = [
      ['Date', 'Revenue', 'Orders', 'Customers', 'Avg Order Value'],
      ...salesData.map(item => [
        item.report_date,
        item.total_revenue || 0,
        item.total_sales || 0,
        item.total_customers || 0,
        item.average_order_value || 0
      ])
    ].map(row => row.join(',')).join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `sales-report-${period}-${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const fetchReports = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem('token')
      
      // Try to fetch from sales reports first
      const response = await fetch(`http://localhost/ecommerce-store1/backend/public/api/v1/admin/sales-reports?period=${period}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      const data = await response.json()
      console.log('Reports data:', data)
      
      if (data.success && data.data.reports && data.data.reports.length > 0) {
        setStats(data.data)
        setSalesData(data.data.reports || [])
        // Process category data if available
        if (data.data.category_breakdown) {
          setCategoryData(data.data.category_breakdown)
        }
      } else {
        // Fallback: fetch orders directly if sales reports is empty
        console.log('No sales reports found, fetching orders directly')
        const ordersResponse = await fetch(`http://localhost/ecommerce-store1/backend/public/api/v1/admin/orders/all`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        })
        const ordersData = await ordersResponse.json()
        console.log('Orders data:', ordersData)
        
        if (ordersData.success && ordersData.data.orders) {
          const orders = ordersData.data.orders
          
          // Store orders data for details table
          setOrdersData(orders)
          
          // Calculate summary from orders
          const totalRevenue = orders.reduce((sum, order) => sum + (Number(order.total) || 0), 0)
          const totalOrders = orders.length
          const totalCustomers = new Set(orders.map(o => o.user_id)).size
          const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0
          
          setStats({
            summary: {
              total_revenue: totalRevenue,
              total_orders: totalOrders,
              total_customers: totalCustomers,
              average_order_value: avgOrderValue
            },
            growth: 0
          })
          
          // Group orders by date for sales data
          const groupedByDate = {}
          orders.forEach(order => {
            const date = new Date(order.created_at).toISOString().split('T')[0]
            if (!groupedByDate[date]) {
              groupedByDate[date] = { report_date: date, total_revenue: 0, total_sales: 0, total_customers: 0 }
            }
            groupedByDate[date].total_revenue += Number(order.total) || 0
            groupedByDate[date].total_sales += 1
            groupedByDate[date].total_customers = new Set(orders.filter(o => new Date(o.created_at).toISOString().split('T')[0] === date).map(o => o.user_id)).size
          })
          
          setSalesData(Object.values(groupedByDate).reverse())
        }
      }
    } catch (error) {
      console.error('Error fetching reports:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="bg-gradient-to-r from-slate-700 via-indigo-700 to-purple-700 rounded-2xl shadow-xl p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                  {t('reports.reports')}
                </h1>
                <p className="text-white/80 text-sm sm:text-base">
                  {t('admin.welcomeMessage') || 'مرحباً بك في لوحة التحكم'}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <select
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="px-4 py-3 border-2 border-white/20 bg-white/10 text-white rounded-xl focus:ring-2 focus:ring-white focus:border-transparent appearance-none cursor-pointer hover:bg-white/20 transition-all duration-200"
                >
                  <option value="daily" className="text-gray-900">{t('reports.daily')}</option>
                  <option value="weekly" className="text-gray-900">{t('reports.weekly')}</option>
                  <option value="monthly" className="text-gray-900">{t('reports.monthly')}</option>
                </select>
                <button 
                  onClick={handleExport}
                  className="flex items-center space-x-2 rtl:space-x-reverse px-4 py-3 bg-white/20 text-white rounded-xl hover:bg-white/30 transition-all duration-200"
                >
                  <Download className="w-5 h-5" />
                  <span>{t('reports.export')}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 hover:shadow-xl transition-all duration-200"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </p>
                  <div className="flex items-center mt-3">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <span className="text-sm font-semibold text-green-500 ml-1 rtl:ml-0 rtl:mr-1">
                      {stat.change}
                    </span>
                  </div>
                </div>
                <div className={`w-14 h-14 ${stat.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Detailed Reports Table */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
        <div className="p-6 border-b dark:border-gray-700 flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            {t('reports.detailedReports')}
          </h3>
          <button className="flex items-center space-x-2 rtl:space-x-reverse px-4 py-2 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-all duration-200">
            <Filter className="w-5 h-5" />
            <span>{t('common.filter')}</span>
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-indigo-50 dark:from-gray-700 dark:to-indigo-900/30">
              <tr>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('reports.date')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('reports.revenue')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('reports.orders')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('reports.customers')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('reports.avgOrderValue')}
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-100 dark:divide-gray-700">
              {loading ? (
                <tr>
                  <td colSpan="5" className="px-6 py-16 text-center text-gray-500 dark:text-gray-400">
                    {t('common.loading') || 'Loading...'}
                  </td>
                </tr>
              ) : salesData.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-16 text-center text-gray-500 dark:text-gray-400">
                    <div className="w-20 h-20 bg-gradient-to-br from-indigo-100 to-indigo-200 dark:from-indigo-900/30 dark:to-indigo-800/30 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <Calendar className="w-10 h-10 text-indigo-500" />
                    </div>
                    <p className="text-lg font-semibold">{t('reports.noReports') || 'No reports yet'}</p>
                  </td>
                </tr>
              ) : (
                salesData.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900 dark:text-white">
                      {item.report_date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-green-600 dark:text-green-400">
                      ${Number(item.total_revenue || 0).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {item.total_sales || 0}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {item.total_customers || 0}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-indigo-600 dark:text-indigo-400">
                      ${item.average_order_value ? Number(item.average_order_value).toFixed(2) : '0.00'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Orders Details Table */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 mt-8">
        <div className="p-6 border-b dark:border-gray-700 flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            {t('reports.ordersDetails') || 'تفاصيل الطلبات'}
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-indigo-50 dark:from-gray-700 dark:to-indigo-900/30">
              <tr>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('reports.orderNumber') || 'رقم الطلب'}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('reports.customer') || 'العميل'}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('reports.items') || 'المنتجات'}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('reports.total') || 'المجموع'}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('reports.status') || 'الحالة'}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('reports.date') || 'التاريخ'}
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-100 dark:divide-gray-700">
              {loading ? (
                <tr>
                  <td colSpan="6" className="px-6 py-16 text-center text-gray-500 dark:text-gray-400">
                    {t('common.loading') || 'Loading...'}
                  </td>
                </tr>
              ) : ordersData.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-16 text-center text-gray-500 dark:text-gray-400">
                    <div className="w-20 h-20 bg-gradient-to-br from-indigo-100 to-indigo-200 dark:from-indigo-900/30 dark:to-indigo-800/30 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <ShoppingCart className="w-10 h-10 text-indigo-500" />
                    </div>
                    <p className="text-lg font-semibold">{t('reports.noOrders') || 'لا توجد طلبات'}</p>
                  </td>
                </tr>
              ) : (
                ordersData.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
                      {order.order_number}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900 dark:text-white">
                      {order.user?.name || '-'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                      {order.items?.map((item, idx) => (
                        <div key={idx} className="text-xs mb-1">
                          {item.product?.name} x {item.quantity}
                        </div>
                      )) || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-green-600 dark:text-green-400">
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
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {new Date(order.created_at).toLocaleDateString('ar-SA')}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Reports
