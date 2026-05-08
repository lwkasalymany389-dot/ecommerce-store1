import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Search, Filter, Eye, ShoppingCart, X, Edit, Trash2 } from 'lucide-react'

const Orders = () => {
  const { t } = useTranslation()
  const [orders, setOrders] = useState([])
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [filterStatus, setFilterStatus] = useState('')

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost/ecommerce-store1/backend/public/api/v1/admin/orders/all', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      const data = await response.json()
      console.log('Admin orders data:', data)
      if (data.success) {
        setOrders(data.data.orders)
      }
    } catch (error) {
      console.error('Error fetching orders:', error)
    }
  }

  const handleViewOrder = (order) => {
    setSelectedOrder(order)
    setShowDetailModal(true)
  }

  const handleEditOrder = (order) => {
    setSelectedOrder(order)
    setShowEditModal(true)
  }

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`http://localhost/ecommerce-store1/backend/public/api/v1/admin/orders/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      })
      
      const data = await response.json()
      
      if (data.success) {
        fetchOrders()
        alert(t('admin.orderStatusUpdated') || 'Order status updated successfully')
      } else {
        alert(data.message || t('admin.errorUpdatingOrderStatus'))
      }
    } catch (error) {
      console.error('Error updating order status:', error)
      alert(t('admin.errorUpdatingOrderStatus') || 'Error updating order status')
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'processing':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'shipped':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      case 'delivered':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
    }
  }

  const filteredOrders = filterStatus 
    ? orders.filter(order => order.status === filterStatus)
    : orders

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
                  {t('admin.orders')}
                </h1>
                <p className="text-white/80 text-sm sm:text-base">
                  {orders.length} {t('orders.total') || 'Total Orders'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 mb-6">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 rtl:right-3 rtl:left-auto top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder={t('orders.orderNumber')}
              className="w-full pl-10 rtl:pr-10 rtl:pl-4 pr-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent appearance-none cursor-pointer hover:border-indigo-400 dark:hover:border-indigo-400 transition-all duration-200"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236366f1' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
              backgroundPosition: 'right 0.5rem center',
              backgroundRepeat: 'no-repeat',
              backgroundSize: '1.5em 1.5em',
              paddingRight: '2.5rem'
            }}
          >
            <option value="">{t('orders.allStatus') || 'All Status'}</option>
            <option value="pending">{t('orderStatus.pending') || 'Pending'}</option>
            <option value="processing">{t('orderStatus.processing') || 'Processing'}</option>
            <option value="shipped">{t('orderStatus.shipped') || 'Shipped'}</option>
            <option value="delivered">{t('orderStatus.delivered') || 'Delivered'}</option>
            <option value="cancelled">{t('orderStatus.cancelled') || 'Cancelled'}</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-indigo-50 dark:from-gray-700 dark:to-indigo-900/30">
              <tr>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('orders.orderNumber')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('orders.customer')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('cart.discount')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('orders.total')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('orders.status')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('orders.date')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('common.actions')}
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-100 dark:divide-gray-700">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-16 text-center text-gray-500 dark:text-gray-400">
                    <div className="w-20 h-20 bg-gradient-to-br from-indigo-100 to-indigo-200 dark:from-indigo-900/30 dark:to-indigo-800/30 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <ShoppingCart className="w-10 h-10 text-indigo-500" />
                    </div>
                    <p className="text-lg font-semibold">{t('admin.noOrdersYet') || 'No orders yet'}</p>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-bold text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
                        {order.order_number}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900 dark:text-white">
                        {order.user?.name || '-'}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                        {order.user?.email || '-'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-green-600 dark:text-green-400">
                        {order.discount ? `-$${Number(order.discount).toFixed(2)}` : '-'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                        ${Number(order.total).toFixed(2)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                        order.status === 'pending'
                          ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-sm'
                          : order.status === 'processing'
                          ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-sm'
                          : order.status === 'shipped'
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-sm'
                          : order.status === 'delivered'
                          ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-sm'
                          : 'bg-gradient-to-r from-red-500 to-rose-500 text-white shadow-sm'
                      }`}>
                        {t(`orderStatus.${order.status}`) || order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900 dark:text-white">
                        {new Date(order.created_at).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <button
                          onClick={() => handleViewOrder(order)}
                          className="flex items-center space-x-2 rtl:space-x-reverse px-3 py-2 bg-gradient-to-r from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30 text-blue-600 dark:text-blue-400 rounded-lg hover:from-blue-200 hover:to-blue-300 dark:hover:from-blue-800/50 dark:hover:to-blue-700/50 transition-all duration-200"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleEditOrder(order)}
                          className="flex items-center space-x-2 rtl:space-x-reverse px-3 py-2 bg-gradient-to-r from-green-100 to-green-200 dark:from-green-900/30 dark:to-green-800/30 text-green-600 dark:text-green-400 rounded-lg hover:from-green-200 hover:to-green-300 dark:hover:from-green-800/50 dark:hover:to-green-700/50 transition-all duration-200"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <select
                          value={order.status}
                          onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                          className="text-xs px-3 py-2 border-2 border-indigo-200 dark:border-indigo-500 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent appearance-none cursor-pointer hover:border-indigo-400 dark:hover:border-indigo-400 transition-all duration-200"
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236366f1' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                            backgroundPosition: 'right 0.5rem center',
                            backgroundRepeat: 'no-repeat',
                            backgroundSize: '1.5em 1.5em',
                            paddingRight: '2.5rem'
                          }}
                        >
                          <option value="pending">{t('orderStatus.pending')}</option>
                          <option value="processing">{t('orderStatus.processing')}</option>
                          <option value="shipped">{t('orderStatus.shipped')}</option>
                          <option value="delivered">{t('orderStatus.delivered')}</option>
                          <option value="cancelled">{t('orderStatus.cancelled')}</option>
                        </select>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Order Modal */}
      {showEditModal && selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b dark:border-gray-700 sticky top-0 bg-white dark:bg-gray-800">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {t('admin.editOrder') || 'Edit Order'} - {selectedOrder.order_number}
              </h2>
              <button 
                onClick={() => setShowEditModal(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('orders.customer')}
                  </label>
                  <p className="text-sm text-gray-900 dark:text-white">
                    {selectedOrder.user?.name || '-'}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('orders.status')}
                  </label>
                  <select
                    value={selectedOrder.status}
                    onChange={(e) => setSelectedOrder({...selectedOrder, status: e.target.value})}
                    className="w-full mt-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    <option value="pending">{t('orderStatus.pending')}</option>
                    <option value="processing">{t('orderStatus.processing')}</option>
                    <option value="shipped">{t('orderStatus.shipped')}</option>
                    <option value="delivered">{t('orderStatus.delivered')}</option>
                    <option value="cancelled">{t('orderStatus.cancelled')}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('orders.orderTotal')}
                  </label>
                  <p className="text-sm text-gray-900 dark:text-white">
                    ${Number(selectedOrder.total).toFixed(2)}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('orders.paymentStatus')}
                  </label>
                  <p className="text-sm text-gray-900 dark:text-white">
                    {t(`orderStatus.${selectedOrder.payment_status}`) || selectedOrder.payment_status}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 p-6 border-t dark:border-gray-700">
              <button
                onClick={() => setShowEditModal(false)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                {t('common.cancel') || 'Cancel'}
              </button>
              <button
                onClick={async () => {
                  try {
                    const token = localStorage.getItem('token')
                    const response = await fetch(`http://localhost/ecommerce-store1/backend/public/api/v1/admin/orders/${selectedOrder.id}/status`, {
                      method: 'PUT',
                      headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                      },
                      body: JSON.stringify({
                        status: selectedOrder.status
                      })
                    })
                    
                    const data = await response.json()
                    
                    if (data.success) {
                      fetchOrders()
                      setShowEditModal(false)
                      alert(t('admin.orderUpdated') || 'Order updated successfully')
                    } else {
                      alert(data.message || 'Error updating order')
                    }
                  } catch (error) {
                    console.error('Error updating order:', error)
                    alert('Error updating order')
                  }
                }}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200"
              >
                {t('common.save') || 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Order Detail Modal */}
      {showDetailModal && selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b dark:border-gray-700 sticky top-0 bg-white dark:bg-gray-800">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {t('admin.orderDetails')} - {selectedOrder.order_number}
              </h2>
              <button 
                onClick={() => setShowDetailModal(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('orders.customer')}
                  </label>
                  <p className="text-sm text-gray-900 dark:text-white">
                    {selectedOrder.user?.name || '-'}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {selectedOrder.user?.email || '-'}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('orders.status')}
                  </label>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(selectedOrder.status)}`}>
                    {t(`orderStatus.${selectedOrder.status}`) || selectedOrder.status}
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('cart.discount')}
                  </label>
                  <p className="text-sm font-semibold text-green-600 dark:text-green-400">
                    {selectedOrder.discount ? `-$${Number(selectedOrder.discount).toFixed(2)}` : '-'}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('orders.total')}
                  </label>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    ${Number(selectedOrder.total).toFixed(2)}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('orders.date')}
                  </label>
                  <p className="text-sm text-gray-900 dark:text-white">
                    {new Date(selectedOrder.created_at).toLocaleString()}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('checkout.couponCode')}
                  </label>
                  <p className="text-sm text-gray-900 dark:text-white">
                    {selectedOrder.coupon_code || '-'}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  {t('orders.items')}
                </h3>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  {selectedOrder.items?.map((item, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b dark:border-gray-600 last:border-0">
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {item.product?.name || t('products.product')}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {t('common.quantity')}: {item.quantity} × ${item.price}
                        </p>
                      </div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        ${item.quantity * item.price}
                      </p>
                    </div>
                  )) || (
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t('orders.noOrdersFound')}</p>
                  )}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  {t('orders.shippingAddress')}
                </h3>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <p className="text-sm text-gray-900 dark:text-white">
                    {selectedOrder.shipping_address?.address || '-'}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {selectedOrder.shipping_address?.city || '-'}{' '}
                    {selectedOrder.shipping_address?.country || '-'}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {t('common.phone')}: {selectedOrder.shipping_address?.phone || '-'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Orders
