import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { 
  ShoppingCart, 
  Heart, 
  User, 
  Search, 
  Menu, 
  X, 
  Sun, 
  Moon,
  Globe,
  Package,
  LogOut,
  Bell,
  ShoppingBag,
  Star,
  ChevronRight,
  ArrowRight,
  CheckCircle,
  Truck,
  Shield,
  Headphones,
  RefreshCw
} from 'lucide-react'
import { useQuery, useMutation, useQueryClient } from 'react-query'
import { productsAPI, categoriesAPI, cartAPI, wishlistAPI } from '@services/api'
import { useCartStore } from '@store/cartStore'
import { useWishlistStore } from '@store/wishlistStore'
import toast from 'react-hot-toast'
import Advertisements from '@components/Advertisements'

const Home = () => {
  const { t, i18n } = useTranslation()

  // Fetch featured products
  const { data: featuredProducts, isLoading: loadingFeatured } = useQuery(
    'featuredProducts',
    () => productsAPI.getFeatured(8).then(res => res.data.data.products),
    { staleTime: 5 * 60 * 1000 }
  )

  // Fetch latest products
  const { data: latestProducts, isLoading: loadingLatest } = useQuery(
    'latestProducts',
    () => productsAPI.getLatest(8).then(res => res.data.data.products),
    { staleTime: 5 * 60 * 1000 }
  )

  // Fetch featured categories
  const { data: featuredCategories, isLoading: loadingCategories } = useQuery(
    'featuredCategories',
    () => categoriesAPI.getFeatured(6).then(res => res.data.data.categories),
    { staleTime: 5 * 60 * 1000 }
  )

  return (
    <div className="min-h-screen">
      {/* Advertisements Section */}
      <Advertisements />

      {/* Featured Categories */}
      {featuredCategories && featuredCategories.length > 0 && (
        <section className="py-20 bg-gradient-to-b from-white to-purple-50 dark:from-gray-900 dark:to-gray-800">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-sm font-medium mb-4">
                {t('categories.categories') || 'الفئات'}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                {t('home.categoriesSubtitle') || 'تصفح تشكيلتنا الواسعة من الفئات'}
              </h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {loadingCategories ? (
                Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="animate-pulse">
                    <div className="bg-gray-200 dark:bg-gray-700 h-32 rounded-2xl"></div>
                    <div className="mt-3 h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mx-auto"></div>
                  </div>
                ))
              ) : (
                featuredCategories.map((category) => (
                  <Link
                    key={category.id}
                    to={`/categories/${category.slug}`}
                    className="group block text-center transform hover:-translate-y-2 transition-all duration-300"
                  >
                    <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-all mb-3 aspect-square border-2 border-transparent hover:border-purple-500">
                      {category.image_url ? (
                        <img
                          src={category.image_url}
                          alt={i18n.language === 'ar' ? (category.name_ar || category.name_en) : (category.name_en || category.name_ar)}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30">
                          <ShoppingBag className="w-12 h-12 text-purple-400" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                      {i18n.language === 'ar' ? (category.name_ar || category.name_en) : (category.name_en || category.name_ar)}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {category.products_count} {t('products.products') || 'منتج'}
                    </p>
                  </Link>
                ))
              )}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      {featuredProducts && featuredProducts.length > 0 && (
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
              <div>
                <span className="inline-block px-4 py-2 bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 rounded-full text-sm font-medium mb-4">
                  {t('products.featured') || 'منتجات مميزة'}
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                  {t('home.featuredSubtitle') || 'منتجات مختارة خصيصاً لك'}
                </h2>
              </div>
              <Link
                to="/products?featured=true"
                className="hidden md:flex items-center space-x-2 rtl:space-x-reverse bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-full hover:shadow-lg transition-all transform hover:scale-105"
              >
                <span>{t('common.viewAll') || 'عرض الكل'}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {loadingFeatured ? (
                Array.from({ length: 8 }).map((_, index) => (
                  <ProductSkeleton key={index} />
                ))
              ) : (
                featuredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))
              )}
            </div>

            <div className="mt-8 text-center md:hidden">
              <Link
                to="/products?featured=true"
                className="inline-flex items-center space-x-2 rtl:space-x-reverse bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-full"
              >
                <span>{t('common.viewAll') || 'عرض الكل'}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Latest Products */}
      {latestProducts && latestProducts.length > 0 && (
        <section className="py-20 bg-gradient-to-b from-purple-50 to-white dark:from-gray-800 dark:to-gray-900">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
              <div>
                <span className="inline-block px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full text-sm font-medium mb-4">
                  {t('products.latest') || 'أحدث المنتجات'}
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                  {t('home.latestSubtitle') || 'اكتشف أحدث وصلتنا'}
                </h2>
              </div>
              <Link
                to="/products?sort=newest"
                className="hidden md:flex items-center space-x-2 rtl:space-x-reverse bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-3 rounded-full hover:shadow-lg transition-all transform hover:scale-105"
              >
                <span>{t('common.viewAll') || 'عرض الكل'}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {loadingLatest ? (
                Array.from({ length: 8 }).map((_, index) => (
                  <ProductSkeleton key={index} />
                ))
              ) : (
                latestProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))
              )}
            </div>

            <div className="mt-8 text-center md:hidden">
              <Link
                to="/products?sort=newest"
                className="inline-flex items-center space-x-2 rtl:space-x-reverse bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-3 rounded-full"
              >
                <span>{t('common.viewAll') || 'عرض الكل'}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Newsletter Section */}
      <section className="py-24 bg-gradient-to-br from-slate-700 via-indigo-800 to-purple-900 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-10 w-64 h-64 bg-gradient-to-br from-blue-400/10 to-indigo-400/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-gradient-to-br from-indigo-400/10 to-purple-400/10 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-3xl mx-auto">
            <div className="inline-block px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full mb-8 border border-white/20">
              <span className="text-base font-semibold text-white">📧 {t('home.newsletterLabel') || 'النشرة البريدية'}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              {t('home.newsletterTitle') || 'اشترك في نشرتنا البريدية'}
            </h2>
            <p className="text-white/85 mb-10 max-w-2xl mx-auto text-lg font-medium leading-relaxed">
              {t('home.newsletterSubtitle') || 'احصل على آخر التحديثات حول المنتجات الجديدة والعروض القادمة'}
            </p>
            <form className="max-w-xl mx-auto flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder={t('common.email') || 'البريد الإلكتروني'}
                className="flex-1 px-8 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-4 focus:ring-indigo-400/30 shadow-lg w-full sm:w-auto border border-white/20 bg-white/98 backdrop-blur-sm text-base font-medium placeholder-gray-500"
              />
              <button
                type="submit"
                className="px-10 py-4 bg-gradient-to-r from-blue-400 to-indigo-500 text-white font-semibold rounded-xl hover:from-blue-500 hover:to-indigo-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg w-full sm:w-auto"
              >
                {t('common.subscribe') || 'اشترك'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

// Product Card Component
const ProductCard = ({ product }) => {
  const { t, i18n } = useTranslation()
  const queryClient = useQueryClient()
  const addItem = useCartStore(state => state.addItem)
  const addWishlistItem = useWishlistStore(state => state.addItem)
  
  // Generate session ID for guest users
  const sessionId = localStorage.getItem('cart_session_id') || 
    (() => {
      const id = 'sess_' + Math.random().toString(36).substr(2, 9)
      localStorage.setItem('cart_session_id', id)
      return id
    })()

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

  // Add to wishlist mutation
  const addToWishlistMutation = useMutation(
    (data) => wishlistAPI.addToWishlist({ ...data, session_id: sessionId }),
    {
      onSuccess: (response) => {
        queryClient.invalidateQueries('wishlist')
        toast.success(t('products.productAddedToWishlist'))
        
        // Update local wishlist store
        try {
          const wishlistItem = response.data.data.wishlist_item
          addWishlistItem({
            id: wishlistItem.id,
            product_id: wishlistItem.product_id,
            product: wishlistItem.product || product,
          })
        } catch (error) {
          console.error('Error updating wishlist store:', error)
        }
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || t('common.error'))
      },
    }
  )

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCartMutation.mutate({
      product_id: product.id,
      quantity: 1,
    })
  }

  const handleAddToWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToWishlistMutation.mutate({
      product_id: product.id,
    })
  }

  return (
    <Link to={`/products/${product.slug}`} className="group block">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden">
          {product.primary_image_url ? (
            <img
              src={product.primary_image_url}
              alt={i18n.language === 'ar' ? (product.name_ar || product.name_en) : (product.name_en || product.name_ar)}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-gray-700">
              <ShoppingBag className="w-16 h-16 text-gray-400" />
            </div>
          )}
          
          {/* Discount Badge */}
          {product.has_discount && (
            <div className="absolute top-3 right-3 rtl:left-3 rtl:right-auto bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
              -{product.discount_percentage}%
            </div>
          )}
          
          {/* Featured Badge */}
          {product.featured && (
            <div className="absolute top-3 left-3 rtl:right-3 rtl:left-auto bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-xs font-bold px-2 py-1 rounded">
              {t('common.featured')}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-4">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {i18n.language === 'ar' ? (product.name_ar || product.name_en) : (product.name_en || product.name_ar)}
          </h3>

          {/* Rating */}
          <div className="flex items-center mb-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(product.rating || 0)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
              ({product.reviews_count || 0})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg font-bold text-indigo-600">
              ${(parseFloat(product.price) || 0).toFixed(2)}
            </span>
            {product.compare_price && (
              <span className="text-sm text-gray-500 line-through">
                ${(parseFloat(product.compare_price) || 0).toFixed(2)}
              </span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleAddToCart}
              disabled={addToCartMutation.isLoading}
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-2 px-4 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="text-sm">
                {addToCartMutation.isLoading ? t('common.loading') : t('cart.addToCart')}
              </span>
            </button>
            <button
              onClick={handleAddToWishlist}
              disabled={addToWishlistMutation.isLoading}
              className="flex items-center justify-center p-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Heart className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}

// Product Skeleton Loading
const ProductSkeleton = () => (
  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden">
    <div className="aspect-square bg-gray-200 dark:bg-gray-700 animate-pulse"></div>
    <div className="p-4 space-y-3">
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 animate-pulse"></div>
      <div className="flex items-center gap-2">
        <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
        <div className="h-4 w-12 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
      </div>
    </div>
  </div>
)

export default Home
