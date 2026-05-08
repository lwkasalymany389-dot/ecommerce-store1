import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useQuery } from 'react-query'
import { 
  ShoppingCart, 
  Heart, 
  Star, 
  Minus, 
  Plus, 
  Share2, 
  Truck, 
  Shield, 
  RotateCcw,
  CheckCircle,
  ChevronRight
} from 'lucide-react'
import { productsAPI, cartAPI, wishlistAPI } from '@services/api'
import { useCartStore } from '@store/cartStore'
import { useWishlistStore } from '@store/wishlistStore'
import toast from 'react-hot-toast'

const ProductDetail = () => {
  const { t, i18n } = useTranslation()
  const { slug } = useParams()
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const { addItem: addToCart } = useCartStore()
  const { toggleItem, isInWishlist } = useWishlistStore()

  const { data: productData, isLoading } = useQuery(
    ['product', slug],
    () => productsAPI.getBySlug(slug).then(res => res.data.data),
    { enabled: !!slug }
  )

  const product = productData?.product

  const handleAddToCart = async () => {
    try {
      await cartAPI.addToCart({
        product_id: product.id,
        quantity,
      })
      addToCart({
        product_id: product.id,
        quantity,
        price: product.price,
        product,
      })
      toast.success(t('cart.itemAddedToCart'))
    } catch (error) {
      toast.error(t('common.error'))
    }
  }

  const handleToggleWishlist = async () => {
    try {
      await wishlistAPI.toggleWishlist({ product_id: product.id })
      toggleItem(product)
      toast.success(isInWishlist(product.id) ? t('wishlist.itemRemovedFromWishlist') : t('wishlist.itemAddedToWishlist'))
    } catch (error) {
      toast.error(t('common.error'))
    }
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="animate-pulse">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="h-96 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
            <div className="space-y-4">
              <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
              <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          {t('products.productNotFound')}
        </h2>
        <Link to="/products" className="text-indigo-600 hover:text-indigo-700">
          {t('products.products')}
        </Link>
      </div>
    )
  }

  const images = product.images?.map(img => img.image_url) || [product.primary_image_url]
  const discount = product.has_discount ? product.discount_percentage : 0

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 rtl:space-x-reverse text-sm text-gray-600 dark:text-gray-400 mb-8">
        <Link to="/" className="hover:text-indigo-600">{t('navigation.home')}</Link>
        <ChevronRight className="w-4 h-4 rtl:rotate-180" />
        <Link to="/products" className="hover:text-indigo-600">{t('navigation.products')}</Link>
        <ChevronRight className="w-4 h-4 rtl:rotate-180" />
        <span className="text-gray-900 dark:text-white">{i18n.language === 'ar' ? product?.name_ar || product?.name : product?.name_en || product?.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Images */}
        <div>
          <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800 mb-4">
            <img
              src={images[selectedImage] || product.primary_image_url}
              alt={i18n.language === 'ar' ? product?.name_ar || product?.name : product?.name_en || product?.name}
              className="w-full h-full object-cover"
            />
            {discount > 0 && (
              <div className="absolute top-4 right-4 rtl:left-4 rtl:right-auto bg-red-500 text-white text-sm font-bold px-3 py-1 rounded">
                -{discount}%
              </div>
            )}
          </div>
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative aspect-square rounded-lg border-2 overflow-hidden
                    ${selectedImage === index
                      ? 'border-indigo-600'
                      : 'border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            {i18n.language === 'ar' ? product?.name_ar || product?.name : product?.name_en || product?.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center space-x-2 rtl:space-x-reverse mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(product.rating || 0)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {Number(product.rating || 0).toFixed(1)} ({product.reviews_count || 0} {t('reviews.reviews')})
            </span>
          </div>

          {/* Price */}
          <div className="mb-6">
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <span className="text-3xl font-bold text-indigo-600">
                ${product.price}
              </span>
              {product.compare_price && (
                <>
                  <span className="text-xl text-gray-500 line-through">
                    ${product.compare_price}
                  </span>
                  {discount > 0 && (
                    <span className="text-sm text-green-600 font-medium">
                      {t('products.youSave')} ${((product.compare_price - product.price).toFixed(2))}
                    </span>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              {t('common.description')}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {product.description}
            </p>
          </div>

          {/* Quantity */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('cart.quantity')}
            </label>
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <Minus className="w-4 h-4" />
              </button>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-20 text-center border border-gray-300 dark:border-gray-600 rounded-lg py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                min="1"
              />
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex items-center justify-center border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <button
              onClick={handleAddToCart}
              disabled={!product.in_stock}
              className="flex-1 flex items-center justify-center space-x-2 rtl:space-x-reverse px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>{product.in_stock ? t('cart.addToCart') : t('products.outOfStock')}</span>
            </button>
            <button
              onClick={handleToggleWishlist}
              className="flex items-center justify-center space-x-2 rtl:space-x-reverse px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-red-500 text-red-500' : ''}`} />
              <span>{isInWishlist(product.id) ? t('wishlist.removeFromWishlist') : t('wishlist.addToWishlist')}</span>
            </button>
            <button className="flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t dark:border-gray-700">
            <div className="text-center">
              <Truck className="w-6 h-6 text-indigo-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600 dark:text-gray-400">{t('common.freeShipping')}</p>
            </div>
            <div className="text-center">
              <Shield className="w-6 h-6 text-indigo-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600 dark:text-gray-400">{t('common.securePayment')}</p>
            </div>
            <div className="text-center">
              <RotateCcw className="w-6 h-6 text-indigo-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600 dark:text-gray-400">{t('common.easyReturns')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="mt-12">
        <div className="border-b dark:border-gray-700 mb-6">
          <div className="flex space-x-8 rtl:space-x-reverse">
            <button className="pb-4 border-b-2 border-indigo-600 text-indigo-600 font-medium">
              {t('common.description')}
            </button>
            <button className="pb-4 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
              {t('reviews.reviews')}
            </button>
            <button className="pb-4 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
              {t('common.specifications')}
            </button>
          </div>
        </div>

        <div className="prose dark:prose-invert max-w-none">
          <p>{product.description}</p>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
