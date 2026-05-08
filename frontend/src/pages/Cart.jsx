import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Package,
  CreditCard
} from 'lucide-react'
import { useQuery, useMutation, useQueryClient } from 'react-query'
import toast from 'react-hot-toast'
import { cartAPI } from '@services/api'
import { useCartStore } from '@store/cartStore'
import { useAuthStore } from '@store/authStore'

const Cart = () => {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { isAuthenticated } = useAuthStore()
  const { clearCart } = useCartStore()

  // Attribute translations
  const attributeTranslations = {
    ar: {
      color: 'اللون',
      size: 'الحجم',
      material: 'المادة',
      weight: 'الوزن',
      length: 'الطول',
      width: 'العرض',
      height: 'الارتفاع',
    },
    en: {
      color: 'Color',
      size: 'Size',
      material: 'Material',
      weight: 'Weight',
      length: 'Length',
      width: 'Width',
      height: 'Height',
    }
  }

  const translateAttributeKey = (key) => {
    const lang = i18n.language || 'en'
    return attributeTranslations[lang][key?.toLowerCase()] || key
  }

  // Generate session ID for guest users
  const sessionId = !isAuthenticated ? localStorage.getItem('cart_session_id') || 
    (() => {
      const id = 'sess_' + Math.random().toString(36).substr(2, 9)
      localStorage.setItem('cart_session_id', id)
      return id
    })() : null

  // Fetch cart items
  const { data: cartData, isLoading } = useQuery(
    'cart',
    () => cartAPI.getCart(sessionId).then(res => res.data.data),
    {
      onSuccess: (data) => {
        // Update local cart store
        const items = data.cart_items.map(item => ({
          id: item.id,
          product_id: item.product_id,
          variant_id: item.variant_id,
          quantity: item.quantity,
          price: item.price,
          product: item.product,
          variant: item.variant,
        }))
        useCartStore.getState().setItems(items)
      },
      enabled: isAuthenticated || !!sessionId,
    }
  )

  // Update quantity mutation
  const updateMutation = useMutation(
    ({ id, quantity }) => cartAPI.updateItem(id, { quantity, session_id: sessionId }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('cart')
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || t('common.error'))
      },
    }
  )

  // Remove item mutation
  const removeMutation = useMutation(
    (id) => cartAPI.removeItem(id, { session_id: sessionId }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('cart')
        toast.success(t('cart.itemRemovedFromCart'))
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || t('common.error'))
      },
    }
  )

  // Clear cart mutation
  const clearMutation = useMutation(
    () => cartAPI.clearCart(sessionId),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('cart')
        clearCart()
        toast.success(t('cart.cartCleared'))
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || t('common.error'))
      },
    }
  )

  const handleQuantityChange = (itemId, currentQty, change) => {
    const newQty = currentQty + change
    if (newQty > 0) {
      updateMutation.mutate({ id: itemId, quantity: newQty })
    } else {
      removeMutation.mutate(itemId)
    }
  }

  const cartItems = cartData?.cart_items || []
  const subtotal = cartData?.total || 0
  const shipping = subtotal >= 200 ? 0 : 20
  const tax = subtotal * 0.15
  const total = subtotal + shipping + tax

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

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="w-12 h-12 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            {t('cart.cartEmpty')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            {t('cart.browseProducts') || 'Browse our products and add items to your cart'}
          </p>
          <Link
            to="/products"
            className="inline-flex items-center space-x-2 rtl:space-x-reverse px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
          >
            <span>{t('cart.continueShopping')}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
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
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-2xl">
              <ShoppingCart className="w-8 h-8" />
            </div>
            <div>
              <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-2">
                {cartItems.length} {t('cart.items')}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold">
                {t('cart.shoppingCart')}
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {/* Clear Cart Button */}
          <div className="flex justify-end">
            <button
              onClick={() => clearMutation.mutate()}
              disabled={clearMutation.isLoading}
              className="flex items-center space-x-2 rtl:space-x-reverse px-3 sm:px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white font-medium rounded-full hover:shadow-lg transition-all transform hover:scale-105 text-sm sm:text-base"
            >
              <Trash2 className="w-4 h-4" />
              <span className="hidden sm:inline">{t('cart.clearCart')}</span>
            </button>
          </div>

          {/* Cart Items List */}
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-3 sm:p-4 flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4 rtl:space-x-reverse border-2 border-transparent hover:border-purple-300"
              >
                {/* Product Image */}
                <Link to={`/products/${item.product?.slug}`} className="flex-shrink-0">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 rounded-xl overflow-hidden">
                    {item.product?.primary_image_url ? (
                      <img
                        src={item.product.primary_image_url}
                        alt={i18n.language === 'ar' ? item.product?.name_ar || item.product?.name : item.product?.name_en || item.product?.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package className="w-8 h-8 text-purple-400" />
                      </div>
                    )}
                  </div>
                </Link>

                {/* Product Info */}
                <div className="flex-grow min-w-0">
                  <Link
                    to={`/products/${item.product?.slug}`}
                    className="text-lg font-semibold text-gray-900 dark:text-white hover:text-purple-600 dark:hover:text-purple-400 truncate block transition-colors mb-1"
                  >
                    {i18n.language === 'ar' ? item.product?.name_ar || item.product?.name : item.product?.name_en || item.product?.name}
                  </Link>

                  {/* Category */}
                  {item.product?.category && (
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs px-2 py-1 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 text-indigo-600 dark:text-indigo-400 rounded-full font-medium">
                        {i18n.language === 'ar' ? item.product.category.name_ar || item.product.category.name : item.product.category.name_en || item.product.category.name}
                      </span>
                    </div>
                  )}
                  
                  {/* Variant */}
                  {item.variant && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                      {t('cart.variant') || 'Variant'}: {i18n.language === 'ar' ? (item.variant.name_ar || item.variant.name) : (item.variant.name_en || item.variant.name)}
                    </p>
                  )}

                  {/* Short Description */}
                  {item.product?.description && (
                    <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 mb-2">
                      {i18n.language === 'ar' ? (item.product.description_ar || item.product.description) : (item.product.description_en || item.product.description)}
                    </p>
                  )}

                  {/* Attributes */}
                  {item.variant?.attributes && Object.keys(item.variant.attributes).length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-2">
                      {Object.entries(item.variant.attributes).map(([key, value]) => (
                        <span key={key} className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-md">
                          {translateAttributeKey(key)}: {value}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  <p className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent font-bold text-lg">
                    ${item.price}
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <button
                    onClick={() => handleQuantityChange(item.id, item.quantity, -1)}
                    disabled={updateMutation.isLoading}
                    className="w-10 h-10 flex items-center justify-center border-2 border-purple-300 dark:border-purple-500 rounded-xl hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-all text-purple-600 dark:text-purple-400"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center font-bold text-gray-900 dark:text-white">{item.quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(item.id, item.quantity, 1)}
                    disabled={updateMutation.isLoading}
                    className="w-10 h-10 flex items-center justify-center border-2 border-purple-300 dark:border-purple-500 rounded-xl hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-all text-purple-600 dark:text-purple-400"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Subtotal */}
                <div className="text-right rtl:text-left min-w-[80px]">
                  <p className="font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent text-lg">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => removeMutation.mutate(item.id)}
                  disabled={removeMutation.isLoading}
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>

          {/* Continue Shopping */}
          <Link
            to="/products"
            className="inline-flex items-center space-x-2 rtl:space-x-reverse text-primary-600 hover:text-primary-700 font-medium"
          >
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            <span>{t('cart.continueShopping')}</span>
          </Link>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-gradient-to-br from-purple-100 to-pink-100 dark:from-gray-800 dark:to-gray-700 rounded-2xl shadow-xl p-4 sm:p-6 sticky top-24 border-2 border-purple-200 dark:border-purple-500">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6 flex items-center gap-2">
              <div className="p-2 bg-purple-600 rounded-lg">
                <CreditCard className="w-5 h-5 text-white" />
              </div>
              {t('checkout.orderSummary')}
            </h2>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>{t('cart.subtotal')}</span>
                <span className="font-semibold text-gray-900 dark:text-white">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>{t('cart.tax')}</span>
                <span className="font-semibold text-gray-900 dark:text-white">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>{t('cart.shipping')}</span>
                <span className="font-semibold text-gray-900 dark:text-white">{shipping === 0 ? t('common.free') : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="border-t-2 border-purple-200 dark:border-purple-500 pt-4">
                <div className="flex justify-between text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  <span>{t('cart.total')}</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {subtotal < 200 && (
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-xl mb-6 text-sm shadow-lg">
                {t('cart.freeShippingMessage') || `Add $${(200 - subtotal).toFixed(2)} more for free shipping!`}
              </div>
            )}

            <button
              onClick={() => navigate('/checkout')}
              className="w-full flex items-center justify-center space-x-2 rtl:space-x-reverse px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full hover:shadow-lg transition-all transform hover:scale-105"
            >
              <CreditCard className="w-5 h-5" />
              <span>{t('cart.proceedToCheckout')}</span>
            </button>

            {/* Payment Icons */}
            <div className="mt-6 flex justify-center space-x-4 rtl:space-x-reverse">
              <div className="w-12 h-8 bg-gradient-to-r from-purple-200 to-pink-200 dark:from-purple-600 dark:to-pink-600 rounded-lg flex items-center justify-center">
                <CreditCard className="w-6 h-4 text-purple-600 dark:text-white" />
              </div>
              <div className="w-12 h-8 bg-gradient-to-r from-purple-200 to-pink-200 dark:from-purple-600 dark:to-pink-600 rounded-lg flex items-center justify-center">
                <CreditCard className="w-6 h-4 text-purple-600 dark:text-white" />
              </div>
              <div className="w-12 h-8 bg-gradient-to-r from-purple-200 to-pink-200 dark:from-purple-600 dark:to-pink-600 rounded-lg flex items-center justify-center">
                <CreditCard className="w-6 h-4 text-purple-600 dark:text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Cart
