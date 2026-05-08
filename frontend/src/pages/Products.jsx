import React, { useState } from 'react'
import { Link, useSearchParams, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { 
  Search, 
  Grid, 
  List, 
  SlidersHorizontal,
  ShoppingBag,
  ShoppingCart,
  Star,
  Heart,
  ChevronLeft,
  ChevronRight,
  ChevronDown
} from 'lucide-react'
import { useQuery, useMutation, useQueryClient } from 'react-query'
import toast from 'react-hot-toast'
import { productsAPI, categoriesAPI, cartAPI, wishlistAPI } from '@services/api'
import { useCartStore } from '@store/cartStore'
import { useWishlistStore } from '@store/wishlistStore'

const Products = () => {
  const { t, i18n } = useTranslation()
  const { slug } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  
  const [viewMode, setViewMode] = useState('grid')
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    search: searchParams.get('q') || '',
    category: searchParams.get('category') || slug || '',
    sortBy: searchParams.get('sort_by') || 'created_at',
    sortOrder: searchParams.get('sort_order') || 'desc',
  })

  const { data: productsData, isLoading } = useQuery(
    ['products', filters, slug],
    () => {
      const params = {
        page: searchParams.get('page') || 1,
        per_page: 12,
        search: filters.search,
        sort_by: filters.sortBy,
        sort_order: filters.sortOrder,
      }
      
      // Use getByCategory API when slug is present
      if (slug) {
        return productsAPI.getByCategory(slug, params).then(res => res.data.data)
      }
      
      // Otherwise use getAll API
      return productsAPI.getAll(params).then(res => res.data.data)
    },
    { staleTime: 5 * 60 * 1000 }
  )

  const { data: categories } = useQuery(
    'categories',
    () => categoriesAPI.getAll().then(res => res.data.data.categories),
    { staleTime: 10 * 60 * 1000 }
  )

  // Fetch current category data when slug is present
  const { data: currentCategory } = useQuery(
    ['category', slug],
    () => categoriesAPI.getBySlug(slug).then(res => res.data.data.category),
    { enabled: !!slug, staleTime: 10 * 60 * 1000 }
  )

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const products = productsData?.products || []
  const pagination = productsData?.pagination || {}

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-slate-700 via-indigo-700 to-purple-700 text-white py-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-white/5 rounded-full blur-3xl"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-4">
                {currentCategory 
                  ? (i18n.language === 'ar' ? (currentCategory.name_ar || currentCategory.name_en) : (currentCategory.name_en || currentCategory.name_ar))
                  : t('products.products')
                }
              </span>
              <h1 className="text-3xl md:text-4xl font-bold">
                {currentCategory 
                  ? (i18n.language === 'ar' ? (currentCategory.name_ar || currentCategory.name_en) : (currentCategory.name_en || currentCategory.name_ar))
                  : t('products.products')
                }
              </h1>
              <p className="text-white/90 mt-2 text-lg">
                {pagination.total || 0} {t('common.products')}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
              <select
                value={`${filters.sortBy}-${filters.sortOrder}`}
                onChange={(e) => {
                  const [sortBy, sortOrder] = e.target.value.split('-')
                  handleFilterChange('sortBy', sortBy)
                  handleFilterChange('sortOrder', sortOrder)
                }}
                className="w-full sm:w-auto py-3 px-4 bg-white/20 backdrop-blur-sm border-2 border-white/30 rounded-xl text-white focus:ring-2 focus:ring-white/50 focus:border-white/50 transition-all"
              >
                <option value="created_at-desc" className="text-gray-900">{t('products.newestFirst')}</option>
                <option value="price-asc" className="text-gray-900">{t('products.priceLowToHigh')}</option>
                <option value="price-desc" className="text-gray-900">{t('products.priceHighToLow')}</option>
                <option value="rating-desc" className="text-gray-900">{t('products.ratingHighToLow')}</option>
              </select>

              <div className="flex items-center bg-white/20 backdrop-blur-sm border-2 border-white/30 rounded-xl overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-3 ${viewMode === 'grid' ? 'bg-white text-indigo-600' : 'text-white hover:bg-white/10'}`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-3 ${viewMode === 'list' ? 'bg-white text-indigo-600' : 'text-white hover:bg-white/10'}`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className={`lg:w-64 ${showFilters ? 'block' : 'hidden lg:block'}`}>
          <div className="bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-gray-800 dark:to-gray-700 rounded-2xl shadow-xl p-6 border-2 border-indigo-200 dark:border-gray-600 sticky top-4">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg">
                <SlidersHorizontal className="w-5 h-5 text-white" />
              </div>
              {t('categories.categories')}
            </h3>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <ChevronDown className="w-5 h-5 text-indigo-600" />
              </div>
              <select
                value={currentCategory?.id || ''}
                onChange={(e) => {
                  if (e.target.value) {
                    window.location.href = `/categories/${categories?.find(c => c.id === parseInt(e.target.value))?.slug || e.target.value}`
                  } else {
                    window.location.href = '/products'
                  }
                }}
                className="w-full py-3 pl-10 pr-4 border-2 border-indigo-300 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 appearance-none cursor-pointer hover:border-indigo-400 dark:hover:border-indigo-400 shadow-sm"
              >
                <option value="">{t('categories.allCategories')}</option>
                {categories?.map((category) => (
                  <option key={category.id} value={category.id} className="py-2">
                    {i18n.language === 'ar' ? (category.name_ar || category.name_en) : (category.name_en || category.name_ar)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </aside>

        <div className="flex-1">
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="bg-gray-200 dark:bg-gray-700 h-48 rounded-lg"></div>
                  <div className="mt-3 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                  <div className="mt-2 h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {t('products.noProductsFound')}
              </h3>
            </div>
          ) : (
            <>
              <div className={`${viewMode === 'grid' ? 'grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6' : 'flex flex-col gap-4'}`}>
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} viewMode={viewMode} />
                ))}
              </div>

              {pagination.last_page > 1 && (
                <div className="flex justify-center mt-8 space-x-2 rtl:space-x-reverse">
                  {Array.from({ length: pagination.last_page }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setSearchParams({ page: i + 1 })}
                      className={`px-4 py-2 rounded-xl font-semibold transition-all transform hover:scale-110 ${
                        pagination.current_page === i + 1
                          ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg'
                          : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 border-2 border-indigo-200 dark:border-indigo-500'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
      </div>
    </div>
  )
}

const ProductCard = ({ product, viewMode = 'grid' }) => {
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
        
        // Update local cart store to auto-update header cart icon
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
        
        // Update local wishlist store to auto-update header wishlist icon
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
        console.error('Error adding to wishlist:', error)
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

  if (viewMode === 'list') {
    return (
      <Link to={`/products/${product.slug}`} className="group block">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex gap-4 border-2 border-transparent hover:border-indigo-500">
          <div className="relative w-48 h-48 flex-shrink-0 overflow-hidden">
            {product.primary_image_url ? (
              <img
                src={product.primary_image_url}
                alt={i18n.language === 'ar' ? (product.name_ar || product.name_en) : (product.name_en || product.name_ar)}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30">
                <ShoppingBag className="w-12 h-12 text-indigo-400" />
              </div>
            )}
            
            {product.has_discount && (
              <div className="absolute top-3 right-3 rtl:left-3 rtl:right-auto bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                -{product.discount_percentage}%
              </div>
            )}
          </div>

          <div className="flex-1 p-4 flex flex-col justify-between">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                {i18n.language === 'ar' ? (product.name_ar || product.name_en) : (product.name_en || product.name_ar)}
              </h3>
              
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
                {i18n.language === 'ar' ? (product.description_ar || product.description_en) : (product.description_en || product.description_ar)}
              </p>
              
              <div className="flex items-center mb-2">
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
                <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
                  ({product.reviews_count || 0})
                </span>
              </div>

              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg font-bold bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                  ${product.price}
                </span>
                {product.compare_price && (
                  <span className="text-sm text-gray-500 line-through">
                    ${product.compare_price}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleAddToCart}
                disabled={addToCartMutation.isLoading}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-2 px-4 rounded-full hover:shadow-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCart className="w-4 h-4" />
                <span className="text-sm">
                  {addToCartMutation.isLoading ? t('common.loading') : t('cart.addToCart')}
                </span>
              </button>
              <button
                onClick={handleAddToWishlist}
                disabled={addToWishlistMutation.isLoading}
                className="flex items-center justify-center p-2 border-2 border-indigo-300 dark:border-indigo-500 rounded-full hover:bg-indigo-100 dark:hover:bg-indigo-900/30 transition-all text-indigo-600 dark:text-indigo-400 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Heart className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link to={`/products/${product.slug}`} className="group block">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-transparent hover:border-indigo-500 transform hover:-translate-y-1">
        <div className="relative aspect-square overflow-hidden">
          {product.primary_image_url ? (
            <img
              src={product.primary_image_url}
              alt={i18n.language === 'ar' ? (product.name_ar || product.name_en) : (product.name_en || product.name_ar)}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30">
              <ShoppingBag className="w-12 h-12 text-indigo-400" />
            </div>
          )}

          {product.has_discount && (
            <div className="absolute top-3 right-3 rtl:left-3 rtl:right-auto bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              -{product.discount_percentage}%
            </div>
          )}
        </div>

        <div className="p-4">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {i18n.language === 'ar' ? (product.name_ar || product.name_en) : (product.name_en || product.name_ar)}
          </h3>
          
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
            {i18n.language === 'ar' ? (product.description_ar || product.description_en) : (product.description_en || product.description_ar)}
          </p>
          
          <div className="flex items-center mb-2">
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
            <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
              ({product.reviews_count || 0})
            </span>
          </div>

          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg font-bold bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
              ${product.price}
            </span>
            {product.compare_price && (
              <span className="text-sm text-gray-500 line-through">
                ${product.compare_price}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleAddToCart}
              disabled={addToCartMutation.isLoading}
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-2 px-4 rounded-full hover:shadow-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="text-sm">
                {addToCartMutation.isLoading ? t('common.loading') : t('cart.addToCart')}
              </span>
            </button>
            <button
              onClick={handleAddToWishlist}
              disabled={addToWishlistMutation.isLoading}
              className="flex items-center justify-center p-2 border-2 border-indigo-300 dark:border-indigo-500 rounded-full hover:bg-indigo-100 dark:hover:bg-indigo-900/30 transition-all text-indigo-600 dark:text-indigo-400 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Heart className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default Products
