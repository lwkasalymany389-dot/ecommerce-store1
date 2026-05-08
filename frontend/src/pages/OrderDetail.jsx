import React from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useQuery } from 'react-query'
import { ordersAPI } from '@services/api'
import {
  Package,
  Calendar,
  DollarSign,
  Truck,
  CheckCircle,
  Clock,
  XCircle,
  MapPin,
  CreditCard,
  ArrowLeft,
  RefreshCw,
  Download
} from 'lucide-react'
import toast from 'react-hot-toast'

const OrderDetail = () => {
  const { t } = useTranslation()
  const { orderNumber } = useParams()
  const navigate = useNavigate()

  const { data: orderData, isLoading, refetch } = useQuery(
    ['order', orderNumber],
    () => ordersAPI.getOrder(orderNumber).then(res => res.data.data),
    {
      enabled: !!orderNumber,
      onError: (error) => {
        toast.error(t('orders.errorLoadingOrder'))
      }
    }
  )

  const order = orderData?.order

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-6 h-6 text-yellow-500" />
      case 'processing':
        return <Package className="w-6 h-6 text-blue-500" />
      case 'shipped':
        return <Truck className="w-6 h-6 text-purple-500" />
      case 'delivered':
        return <CheckCircle className="w-6 h-6 text-green-500" />
      case 'cancelled':
        return <XCircle className="w-6 h-6 text-red-500" />
      default:
        return <Package className="w-6 h-6 text-gray-500" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400 border-yellow-300 dark:border-yellow-600'
      case 'processing':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400 border-blue-300 dark:border-blue-600'
      case 'shipped':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400 border-purple-300 dark:border-purple-600'
      case 'delivered':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400 border-green-300 dark:border-green-600'
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400 border-red-300 dark:border-red-600'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400 border-gray-300 dark:border-gray-600'
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">{t('orders.orderNotFound')}</p>
          <Link
            to="/orders"
            className="inline-flex items-center space-x-2 rtl:space-x-reverse mt-4 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-lg"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            <span>{t('orders.backToOrders')}</span>
          </Link>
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
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-2xl">
                <Package className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">
                  {t('orders.orderDetails')}
                </h1>
                <span className="text-lg font-semibold bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full inline-block">
                  #{order.order_number}
                </span>
              </div>
            </div>
            <button
              onClick={() => refetch()}
              className="p-3 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-colors"
              title={t('common.refresh')}
            >
              <RefreshCw className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Status */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 border-2 border-indigo-200 dark:border-indigo-500">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                {getStatusIcon(order.status)}
                <span>{t('orders.orderStatus')}</span>
              </h2>
              <div className={`inline-flex items-center space-x-3 rtl:space-x-reverse px-6 py-4 text-lg font-bold rounded-2xl border-2 ${getStatusColor(order.status)} shadow-lg`}>
                {getStatusIcon(order.status)}
                <span>{t(`orders.${order.status}`) || order.status}</span>
              </div>
              <p className="mt-4 text-gray-600 dark:text-gray-400">
                {t('orders.orderPlacedOn')}: {new Date(order.created_at).toLocaleString()}
              </p>
            </div>

            {/* Order Items */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 border-2 border-indigo-200 dark:border-indigo-500">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <Package className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                <span>{t('orders.orderItems')}</span>
              </h2>
              <div className="space-y-4">
                {order.items?.map((item, index) => (
                  <div key={index} className="flex items-center space-x-4 rtl:space-x-reverse p-4 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl">
                    <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-800 dark:to-purple-800 rounded-lg flex items-center justify-center">
                      <Package className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div className="flex-grow">
                      <h3 className="font-semibold text-gray-900 dark:text-white">{item.product?.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {t('cart.quantity')}: {item.quantity}
                      </p>
                      {item.variant && (
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {t('cart.variant')}: {item.variant.name}
                        </p>
                      )}
                    </div>
                    <div className="text-right rtl:text-left">
                      <p className="font-bold bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Information */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 border-2 border-indigo-200 dark:border-indigo-500">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <Truck className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                <span>{t('checkout.shippingAddress')}</span>
              </h2>
              <div className="space-y-3">
                <div className="flex items-start space-x-3 rtl:space-x-reverse">
                  <MapPin className="w-5 h-5 text-indigo-600 dark:text-indigo-400 mt-1" />
                  <div>
                    <p className="text-gray-900 dark:text-white font-medium">{order.shipping_address}</p>
                    <p className="text-gray-600 dark:text-gray-400">{order.city}, {order.country}</p>
                    <p className="text-gray-600 dark:text-gray-400">{order.phone}</p>
                    <p className="text-gray-600 dark:text-gray-400">{order.postal_code}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Order Summary */}
            <div className="bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-gray-800 dark:to-gray-700 rounded-2xl shadow-xl p-6 border-2 border-indigo-200 dark:border-indigo-500 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <DollarSign className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                <span>{t('checkout.orderSummary')}</span>
              </h2>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>{t('cart.subtotal')}</span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    ${Number(order.subtotal || 0).toFixed(2)}
                  </span>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between text-green-600 dark:text-green-400">
                    <span>{t('cart.discount')}</span>
                    <span className="font-semibold">
                      -${Number(order.discount || 0).toFixed(2)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>{t('cart.tax')}</span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    ${Number(order.tax || 0).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>{t('cart.shipping')}</span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {Number(order.shipping || 0) === 0 ? t('common.free') : `$${Number(order.shipping || 0).toFixed(2)}`}
                  </span>
                </div>
                <div className="border-t-2 border-indigo-300 dark:border-indigo-600 pt-4">
                  <div className="flex justify-between text-2xl font-bold bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                    <span>{t('cart.total')}</span>
                    <span>${Number(order.total || 0).toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="flex items-center justify-between p-4 bg-white dark:bg-gray-900 rounded-xl border-2 border-indigo-200 dark:border-indigo-600">
                <div className="flex items-center space-x-3 rtl:space-x-reverse">
                  <CreditCard className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <span className="text-gray-900 dark:text-white font-medium">
                    {t('checkout.paymentMethod')}
                  </span>
                </div>
                <span className="text-gray-600 dark:text-gray-400 font-semibold">
                  {order.payment_method === 'cod' ? t('checkout.cashOnDelivery') : t('checkout.creditCard')}
                </span>
              </div>

              {/* Coupon Applied */}
              {order.coupon_code && (
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 rounded-xl border-2 border-green-300 dark:border-green-600">
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                    <span className="text-gray-900 dark:text-white font-medium">
                      {t('cart.couponApplied')}
                    </span>
                  </div>
                  <span className="text-green-600 dark:text-green-400 font-semibold">
                    {order.coupon_code}
                  </span>
                </div>
              )}

              {/* Actions */}
              <div className="space-y-3 mt-6">
                <button
                  onClick={() => navigate('/orders')}
                  className="w-full flex items-center justify-center space-x-2 rtl:space-x-reverse px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all"
                >
                  <ArrowLeft className="w-5 h-5 rtl:rotate-180" />
                  <span>{t('orders.backToOrders')}</span>
                </button>
                <button
                  className="w-full flex items-center justify-center space-x-2 rtl:space-x-reverse px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all"
                >
                  <Download className="w-5 h-5" />
                  <span>{t('orders.downloadInvoice')}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderDetail
