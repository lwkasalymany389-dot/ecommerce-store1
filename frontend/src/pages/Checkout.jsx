import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useQuery, useMutation, useQueryClient } from 'react-query'
import { ordersAPI, cartAPI } from '@services/api'
import { useCartStore } from '@store/cartStore'
import { useAuthStore } from '@store/authStore'
import {
  MapPin,
  CreditCard,
  Truck,
  CheckCircle,
  ArrowRight,
  Ticket
} from 'lucide-react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import toast from 'react-hot-toast'

const Checkout = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { isAuthenticated, user } = useAuthStore()
  const { items: cartItems, total: cartTotal } = useCartStore()
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState(null)
  const [discount, setDiscount] = useState(0)

  const { data: cartData } = useQuery(
    'cart',
    () => cartAPI.getCart().then(res => res.data.data),
    { enabled: isAuthenticated }
  )

  // Validation schema
  const schema = yup.object().shape({
    shipping_address: yup.string().required(t('validation.required')),
    city: yup.string().required(t('validation.required')),
    country: yup.string().required(t('validation.required')),
    phone: yup.string().required(t('validation.required')),
    postal_code: yup.string().required(t('validation.required')),
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      shipping_address: '',
      city: '',
      country: '',
      phone: '',
      postal_code: '',
    },
  })

  const createOrderMutation = useMutation(
    (data) => ordersAPI.createOrder(data),
    {
      onSuccess: (data) => {
        queryClient.invalidateQueries('cart')
        toast.success(t('checkout.orderPlaced'))
        navigate('/orders')
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || t('common.error'))
      },
    }
  )

  const onSubmit = (data) => {
    const orderData = {
      items: cartItems.map(item => ({
        product_id: item.product_id,
        variant_id: item.variant_id || null,
        quantity: item.quantity,
      })),
      shipping_address: data.shipping_address,
      city: data.city,
      country: data.country,
      phone: data.phone,
      postal_code: data.postal_code,
      payment_method: paymentMethod,
      coupon_code: appliedCoupon?.code || null,
      discount_amount: discount,
    }
    createOrderMutation.mutate(orderData)
  }

  const subtotal = cartData?.total || cartTotal
  const shipping = subtotal >= 200 ? 0 : 20
  const tax = subtotal * 0.15
  const total = subtotal + shipping + tax - discount

  const applyCoupon = async () => {
    if (!couponCode.trim()) {
      toast.error(t('cart.enterCouponCode'))
      return
    }

    try {
      const response = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          code: couponCode.toUpperCase(),
          subtotal: subtotal
        })
      })

      const data = await response.json()

      if (data.success) {
        const coupon = data.data.coupon
        let discountAmount = 0

        if (coupon.type === 'percentage') {
          discountAmount = (subtotal * coupon.value) / 100
        } else {
          discountAmount = coupon.value
        }

        // Apply maximum discount limit
        if (coupon.max_discount_amount && discountAmount > coupon.max_discount_amount) {
          discountAmount = coupon.max_discount_amount
        }

        // Check minimum amount requirement
        if (coupon.minimum_amount && subtotal < coupon.minimum_amount) {
          toast.error(t('cart.minimumAmountNotMet', { amount: coupon.minimum_amount }))
          return
        }

        setAppliedCoupon(coupon)
        setDiscount(discountAmount)
        setCouponCode('')
        toast.success(t('cart.couponApplied'))
      } else {
        toast.error(data.message || t('cart.invalidCoupon'))
      }
    } catch (error) {
      console.error('Error validating coupon:', error)
      toast.error(t('cart.errorValidatingCoupon'))
    }
  }

  const removeCoupon = () => {
    setAppliedCoupon(null)
    setDiscount(0)
    toast.success(t('cart.couponRemoved'))
  }

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          {t('auth.loginRequired') || 'Please login to checkout'}
        </h2>
        <button
          onClick={() => navigate('/login')}
          className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:from-blue-600 hover:to-indigo-700"
        >
          {t('auth.login')}
        </button>
      </div>
    )
  }

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          {t('cart.cartEmpty')}
        </h2>
        <button
          onClick={() => navigate('/products')}
          className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:from-blue-600 hover:to-indigo-700"
        >
          {t('cart.continueShopping')}
        </button>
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
              <CreditCard className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">
                {t('checkout.checkout')}
              </h1>
              <p className="text-white/80 mt-1">{t('checkout.checkoutSubtitle') || 'Complete your order securely'}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping Address */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 border-2 border-indigo-200 dark:border-indigo-500">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                {t('checkout.shippingAddress')}
              </h2>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    {t('common.address')}
                  </label>
                  <textarea
                    {...register('shipping_address')}
                    rows={3}
                    className={`w-full px-4 py-3 border-2 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                      errors.shipping_address ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-600 focus:border-indigo-500'
                    }`}
                    placeholder={t('checkout.enterAddress') || 'Enter your full address'}
                  />
                  {errors.shipping_address && (
                    <p className="mt-1 text-sm text-red-600 font-medium">{errors.shipping_address.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      {t('common.city')}
                    </label>
                    <input
                      {...register('city')}
                      className={`w-full px-4 py-3 border-2 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                        errors.city ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-600 focus:border-indigo-500'
                      }`}
                      placeholder={t('checkout.enterCity') || 'Enter your city'}
                    />
                    {errors.city && (
                      <p className="mt-1 text-sm text-red-600 font-medium">{errors.city.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      {t('common.country')}
                    </label>
                    <input
                      {...register('country')}
                      className={`w-full px-4 py-3 border-2 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                        errors.country ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-600 focus:border-indigo-500'
                      }`}
                      placeholder={t('checkout.enterCountry') || 'Enter your country'}
                    />
                    {errors.country && (
                      <p className="mt-1 text-sm text-red-600 font-medium">{errors.country.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      {t('common.phone')}
                    </label>
                    <input
                      {...register('phone')}
                      type="tel"
                      className={`w-full px-4 py-3 border-2 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                        errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-600 focus:border-indigo-500'
                      }`}
                      placeholder={t('checkout.enterPhone') || 'Enter your phone number'}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-sm text-red-600 font-medium">{errors.phone.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      {t('common.postalCode')}
                    </label>
                    <input
                      {...register('postal_code')}
                      className={`w-full px-4 py-3 border-2 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                        errors.postal_code ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-600 focus:border-indigo-500'
                      }`}
                      placeholder={t('checkout.enterPostalCode') || 'Enter your postal code'}
                    />
                    {errors.postal_code && (
                      <p className="mt-1 text-sm text-red-600 font-medium">{errors.postal_code.message}</p>
                    )}
                  </div>
                </div>
              </form>
            </div>

            {/* Payment Method */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 border-2 border-indigo-200 dark:border-indigo-500">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg">
                  <CreditCard className="w-5 h-5 text-white" />
                </div>
                {t('checkout.paymentMethod')}
              </h2>

              <div className="space-y-3">
                <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                  paymentMethod === 'cod' 
                    ? 'bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 border-indigo-500 dark:border-indigo-500' 
                    : 'border-gray-300 dark:border-gray-600 hover:border-indigo-300 dark:hover:border-indigo-500 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}>
                  <input
                    type="radio"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-3 rtl:ml-3 rtl:mr-0 w-5 h-5 text-indigo-600 dark:text-indigo-400"
                  />
                  <Truck className={`w-6 h-6 mr-3 rtl:mr-0 rtl:ml-3 ${paymentMethod === 'cod' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-600 dark:text-gray-400'}`} />
                  <div className="flex-grow">
                    <p className="font-bold text-gray-900 dark:text-white">{t('checkout.cashOnDelivery')}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{t('checkout.codDescription') || 'Pay when you receive your order'}</p>
                  </div>
                  {paymentMethod === 'cod' && (
                    <CheckCircle className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                  )}
                </label>

                <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                  paymentMethod === 'card' 
                    ? 'bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 border-indigo-500 dark:border-indigo-500' 
                    : 'border-gray-300 dark:border-gray-600 hover:border-indigo-300 dark:hover:border-indigo-500 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}>
                  <input
                    type="radio"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-3 rtl:ml-3 rtl:mr-0 w-5 h-5 text-indigo-600 dark:text-indigo-400"
                  />
                  <CreditCard className={`w-6 h-6 mr-3 rtl:mr-0 rtl:ml-3 ${paymentMethod === 'card' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-600 dark:text-gray-400'}`} />
                  <div className="flex-grow">
                    <p className="font-bold text-gray-900 dark:text-white">{t('checkout.creditCard')}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{t('checkout.cardDescription') || 'Pay securely with your credit card'}</p>
                  </div>
                  {paymentMethod === 'card' && (
                    <CheckCircle className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                  )}
                </label>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-gray-800 dark:to-gray-700 rounded-2xl shadow-xl p-6 sticky top-24 border-2 border-indigo-200 dark:border-indigo-500">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg">
                  <CreditCard className="w-5 h-5 text-white" />
                </div>
                {t('checkout.orderSummary')}
              </h2>

              {/* Coupon Section */}
              <div className="mb-6 p-4 bg-white dark:bg-gray-900 rounded-xl border-2 border-indigo-200 dark:border-indigo-600">
                <div className="flex items-center gap-2 mb-3">
                  <Ticket className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <span className="font-bold text-gray-900 dark:text-white">{t('cart.applyCoupon')}</span>
                </div>

                {!appliedCoupon ? (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      placeholder={t('cart.enterCouponCode')}
                      className="flex-grow px-4 py-2 border-2 border-indigo-300 dark:border-indigo-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-white transition-all"
                    />
                    <button
                      onClick={applyCoupon}
                      className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all transform hover:scale-105"
                    >
                      {t('cart.apply')}
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 p-3 rounded-lg border-2 border-green-300 dark:border-green-600">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                      <div>
                        <span className="font-bold text-gray-900 dark:text-white">{appliedCoupon.code}</span>
                        <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">
                          {appliedCoupon.type === 'percentage' ? `${appliedCoupon.value}%` : `$${appliedCoupon.value}`} {t('coupons.off')}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-red-600 hover:text-red-700 font-semibold text-sm transition-colors"
                    >
                      {t('cart.remove')}
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>{t('cart.subtotal')}</span>
                  <span className="font-semibold text-gray-900 dark:text-white">${Number(subtotal).toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600 dark:text-green-400">
                    <span>{t('cart.discount')}</span>
                    <span className="font-bold">-${Number(discount).toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>{t('cart.tax')}</span>
                  <span className="font-semibold text-gray-900 dark:text-white">${Number(tax).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>{t('cart.shipping')}</span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {shipping === 0 ? t('common.free') : `$${Number(shipping).toFixed(2)}`}
                  </span>
                </div>
                <div className="border-t-2 border-indigo-300 dark:border-indigo-600 pt-4">
                  <div className="flex justify-between text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    <span>{t('cart.total')}</span>
                    <span>${Number(total).toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {subtotal < 200 && (
                <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-4 rounded-xl mb-6 text-sm shadow-lg">
                  {t('cart.freeShippingMessage') || `Add $${(200 - subtotal).toFixed(2)} more for free shipping!`}
                </div>
              )}

              <button
                onClick={handleSubmit(onSubmit)}
                disabled={createOrderMutation.isLoading}
                className="w-full flex items-center justify-center space-x-2 rtl:space-x-reverse px-6 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl hover:shadow-xl transition-all transform hover:scale-105 disabled:opacity-50 disabled:transform-none"
              >
                {createOrderMutation.isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <span>{t('checkout.placeOrder')}</span>
                    <ArrowRight className="w-5 h-5 rtl:rotate-180" />
                  </>
                )}
              </button>

              <div className="mt-6 flex items-center justify-center space-x-4 rtl:space-x-reverse text-sm text-gray-600 dark:text-gray-400">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>{t('checkout.secureCheckout') || 'Secure checkout powered by SSL'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
