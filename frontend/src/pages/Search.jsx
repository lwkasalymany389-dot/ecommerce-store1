import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useQuery } from 'react-query'
import { Search as SearchIcon, X, Filter, SlidersHorizontal, ShoppingBag } from 'lucide-react'
import { productsAPI } from '@services/api'
import { Link } from 'react-router-dom'

const SearchPage = () => {
  const { t, i18n } = useTranslation()
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const [searchQuery, setSearchQuery] = useState(query)
  const [showFilters, setShowFilters] = useState(false)
  
  // Filter states
  const [priceRange, setPriceRange] = useState({ min: '', max: '' })
  const [category, setCategory] = useState('')
  const [brand, setBrand] = useState('')
  const [sortBy, setSortBy] = useState('relevance')

  const { data: searchData, isLoading } = useQuery(
    ['search', query, priceRange, category, brand, sortBy],
    () => productsAPI.search({ 
      search: query,
      min_price: priceRange.min,
      max_price: priceRange.max,
      category,
      brand,
      sort_by: sortBy
    }).then(res => res.data.data),
    { enabled: !!query }
  )

  const products = searchData?.products || []

  const handleSearch = (e) => {
    e.preventDefault()
    setSearchParams({ q: searchQuery })
  }

  const handleFilterChange = (key, value) => {
    // Update filter state
  }

  const clearFilters = () => {
    setPriceRange({ min: '', max: '' })
    setCategory('')
    setBrand('')
    setSortBy('relevance')
  }

  useEffect(() => {
    setSearchQuery(query)
  }, [query])

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
        {t('products.search')}
      </h1>

      {/* Search Bar */}
      <div className="mb-8">
        <form onSubmit={handleSearch} className="flex gap-4">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3 rtl:right-3 rtl:left-auto top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('products.search')}
              className="w-full pl-10 rtl:pr-10 rtl:pl-4 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            {t('common.search')}
          </button>
          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 rtl:space-x-reverse px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            <SlidersHorizontal className="w-5 h-5" />
            <span>{t('common.filter')}</span>
          </button>
        </form>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">{t('products.filters')}</h3>
            <button onClick={clearFilters} className="text-sm text-primary-600 hover:text-primary-700">
              {t('common.clear')}
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Price Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('products.priceRange')}
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder={t('products.min')}
                  value={priceRange.min}
                  onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
                <input
                  type="number"
                  placeholder={t('products.max')}
                  value={priceRange.max}
                  onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('products.category')}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="">{t('products.allCategories')}</option>
                {/* Categories will be loaded from API */}
              </select>
            </div>

            {/* Brand */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('products.brand')}
              </label>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="">{t('products.allBrands')}</option>
                {/* Brands will be loaded from API */}
              </select>
            </div>

            {/* Sort By */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('products.sortBy')}
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="relevance">{t('products.relevance')}</option>
                <option value="price_asc">{t('products.priceLowToHigh')}</option>
                <option value="price_desc">{t('products.priceHighToLow')}</option>
                <option value="newest">{t('products.newest')}</option>
                <option value="rating">{t('products.rating')}</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
              <div className="mt-3 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
              <div className="mt-2 h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <SearchIcon className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            {t('products.noProductsFound')}
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {t('products.searchNoResults') || `No results found for "${query}"`}
          </p>
        </div>
      ) : (
        <>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {t('products.searchResults') || `Found ${products.length} results for "${query}"`}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

const ProductCard = ({ product }) => {
  const { t } = useTranslation()

  return (
    <Link to={`/products/${product.slug}`} className="group block">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
        <div className="relative aspect-square overflow-hidden">
          {product.primary_image_url ? (
            <img
              src={product.primary_image_url}
              alt={i18n.language === 'ar' ? product.name_ar || product.name_en : product.name_en || product.name_ar}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-gray-700">
              <ShoppingBag className="w-12 h-12 text-gray-400" />
            </div>
          )}
        </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary-600">
          {i18n.language === 'ar' ? product.name_ar || product.name_en : product.name_en || product.name_ar}
        </h3>

        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-primary-600">
            ${product.price}
          </span>
          {product.compare_price && (
            <span className="text-sm text-gray-500 line-through">
              ${product.compare_price}
            </span>
          )}
            {product.compare_price && (
              <span className="text-sm text-gray-500 line-through">
                ${product.compare_price}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}

export default SearchPage
