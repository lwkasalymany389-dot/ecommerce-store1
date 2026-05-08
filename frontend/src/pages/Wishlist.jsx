import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Heart, ShoppingCart, ArrowRight, ShoppingBag, Package, RefreshCw } from 'lucide-react'
import { useQuery, useMutation, useQueryClient } from 'react-query'
import { wishlistAPI, cartAPI } from '@services/api'
import { useWishlistStore } from '@store/wishlistStore'
import { useCartStore } from '@store/cartStore'
import toast from 'react-hot-toast'

const Wishlist = () => {
  const { t, i18n } = useTranslation()
  const queryClient = useQueryClient()
  const { items: wishlistItems, toggleItem, removeItem } = useWishlistStore()
  const addItem = useCartStore(state => state.addItem)

  // Generate session ID for guest users
  const sessionId = localStorage.getItem('cart_session_id') || 
    (() => {
      const id = 'sess_' + Math.random().toString(36).substr(2, 9)
      localStorage.setItem('cart_session_id', id)
      return id
    })()

  const { data: wishlistData, isLoading } = useQuery(
    'wishlist',
    () => wishlistAPI.getWishlist().then(res => res.data.data),
    {
      onSuccess: (data) => {
        useWishlistStore.getState().setItems(data.wishlist_items)
      },
    }
  )

  const wishlist = wishlistData?.wishlist_items || []

  // Calculate total price
  const totalPrice = wishlist.reduce((sum, item) => sum + (parseFloat(item.product?.price) || 0), 0)

  // Remove from wishlist mutation
  const removeFromWishlistMutation = useMutation(
    (productId) => wishlistAPI.removeFromWishlist(productId),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('wishlist')
        toast.success(t('wishlist.itemRemoved') || 'Item removed from wishlist')
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || t('common.error'))
      },
    }
  )

  // Add to cart mutation
  const addToCartMutation = useMutation(
    (data) => cartAPI.addToCart({ ...data, session_id: sessionId }),
    {
      onSuccess: (response) => {
        queryClient.invalidateQueries('cart')
        toast.success(t('cart.itemAddedToCart'))
        
        // Update local cart store
        const cartItem = response.data.data.cart_item
        addItem({
          id: cartItem.id,
          product_id: cartItem.product_id,
          variant_id: cartItem.variant_id,
          quantity: cartItem.quantity,
          price: cartItem.price,
          product: cartItem.product,
          variant: cartItem.variant,
        })
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || t('common.error'))
      },
    }
  )

  const handleRemoveFromWishlist = (productId) => {
    removeFromWishlistMutation.mutate(productId)
    removeItem(productId)
  }

  const handleAddToCart = (productId) => {
    addToCartMutation.mutate({
      product_id: productId,
      quantity: 1,
    })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4 py-12">
          <div className="animate-pulse space-y-6">
            <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-xl w-1/4"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden">
                  <div className="aspect-square bg-gray-200 dark:bg-gray-700"></div>
                  <div className="p-4 space-y-3">
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-lg mx-auto text-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full w-32 h-32 flex items-center justify-center mx-auto mb-8 shadow-2xl">
                <Heart className="w-16 h-16 text-white fill-current" />
              </div>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {t('wishlist.wishlistEmpty') || 'Your Wishlist is Empty'}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              {t('wishlist.emptyMessage') || 'Your wishlist is empty. Start adding products you love and they will appear here!'}
            </p>
            <Link
              to="/products"
              className="inline-flex items-center space-x-2 rtl:space-x-reverse px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <span>{t('products.products') || 'Browse Products'}</span>
              <ArrowRight className="w-5 h-5 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-12">
        {/* Header Section */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full blur-2xl opacity-30"></div>
                <div className="relative bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full w-16 h-16 flex items-center justify-center shadow-lg">
                  <Heart className="w-8 h-8 text-white fill-current" />
                </div>
              </div>
              <div>
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                  {t('wishlist.myWishlist') || 'My Wishlist'}
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  {wishlist.length} {t('products.products') || 'products'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg px-6 py-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                  {t('cart.total') || 'Total'}
                </p>
                <p className="text-2xl font-bold text-indigo-600">
                  ${totalPrice.toFixed(2)}
                </p>
              </div>
              <Link
                to="/products"
                className="inline-flex items-center space-x-2 rtl:space-x-reverse px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <Package className="w-5 h-5" />
                <span>{t('products.products') || 'Browse Products'}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {wishlist.map((item) => (
            <div
              key={item.id}
              className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
            >
              <div className="relative">
                <Link to={`/products/${item.product?.slug}`} className="block">
                  <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-700">
                    {item.product?.primary_image_url ? (
                      <img
                        src={item.product.primary_image_url}
                        alt={i18n.language === 'ar' ? (item.product?.name_ar || item.product?.name_en) : (item.product?.name_en || item.product?.name_ar)}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <ShoppingBag className="w-16 h-16 text-gray-400" />
                      </div>
                    )}
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </Link>

                {/* Quick Actions */}
                <button
                  onClick={() => handleRemoveFromWishlist(item.product_id)}
                  className="absolute top-4 right-4 rtl:left-4 rtl:right-auto bg-white dark:bg-gray-800 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  <Heart className="w-5 h-5 text-red-600 fill-current" />
                </button>
              </div>

              <div className="p-6">
                <Link
                  to={`/products/${item.product?.slug}`}
                  className="block"
                >
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                    {i18n.language === 'ar' ? (item.product?.name_ar || item.product?.name_en) : (item.product?.name_en || item.product?.name_ar)}
                  </h3>
                </Link>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-indigo-600">
                    ${(parseFloat(item.product?.price) || 0).toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleAddToCart(item.product_id)}
                    disabled={addToCartMutation.isLoading}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    <span>{addToCartMutation.isLoading ? (t('common.loading') || 'Loading...') : (t('cart.addToCart') || 'Add to Cart')}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Section */}
        {wishlist.length > 0 && (
          <div className="mt-12 bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="flex items-center gap-4">
                <RefreshCw className="w-6 h-6 text-indigo-600" />
                <p className="text-gray-600 dark:text-gray-400">
                  {t('wishlist.autoSave') || 'Your wishlist is automatically saved'}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{wishlist.length}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{t('products.products') || 'Products'}</p>
                </div>
                <div className="w-px h-12 bg-gray-200 dark:bg-gray-700"></div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-indigo-600">${totalPrice.toFixed(2)}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{t('cart.total') || 'Total'}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Wishlist
