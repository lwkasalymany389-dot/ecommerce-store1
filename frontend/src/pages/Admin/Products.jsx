import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Plus, Search, Edit, Trash2, Filter, Package, X, Eye } from 'lucide-react'

const Products = () => {
  const { t, i18n } = useTranslation()
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [formData, setFormData] = useState({
    name_en: '',
    name_ar: '',
    description_en: '',
    description_ar: '',
    price: '',
    stock: '',
    category_id: '',
    brand: '',
    sku: '',
    image: null,
    image_url: '',
    featured: false,
    status: 'active',
    track_quantity: true,
    has_variants: false
  })
  const [imagePreview, setImagePreview] = useState(null)
  const [imageUploadType, setImageUploadType] = useState('file')
  const [editProduct, setEditProduct] = useState(null)
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)

  useEffect(() => {
    fetchProducts()
    fetchCategories()
  }, [])

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost/ecommerce-store1/backend/public/api/products', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      const data = await response.json()
      if (data.success) {
        setProducts(data.data.products)
      }
    } catch (error) {
      console.error('Error fetching products:', error)
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await fetch('http://localhost/ecommerce-store1/backend/public/api/categories')
      const data = await response.json()
      if (data.success) {
        setCategories(data.data.categories)
      }
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const token = localStorage.getItem('token')
      const formDataToSend = new FormData()
      formDataToSend.append('name_en', formData.name_en)
      formDataToSend.append('name_ar', formData.name_ar)
      formDataToSend.append('description_en', formData.description_en)
      formDataToSend.append('description_ar', formData.description_ar)
      formDataToSend.append('price', formData.price)
      formDataToSend.append('stock', formData.stock)
      formDataToSend.append('category_id', formData.category_id)
      formDataToSend.append('brand', formData.brand)
      formDataToSend.append('sku', formData.sku)
      formDataToSend.append('featured', formData.featured ? '1' : '0')
      formDataToSend.append('status', formData.status)
      formDataToSend.append('track_quantity', formData.track_quantity ? '1' : '0')
      formDataToSend.append('has_variants', formData.has_variants ? '1' : '0')
      if (imageUploadType === 'file' && formData.image) {
        formDataToSend.append('image', formData.image)
      } else if (imageUploadType === 'url' && formData.image_url) {
        formDataToSend.append('image_url', formData.image_url)
      }

      const response = await fetch('http://localhost/ecommerce-store1/backend/public/api/admin/products', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formDataToSend
      })
      
      const data = await response.json()
      
      if (data.success) {
        setShowAddModal(false)
        setFormData({
          name_en: '',
          name_ar: '',
          description_en: '',
          description_ar: '',
          price: '',
          stock: '',
          category_id: '',
          brand: '',
          sku: '',
          image: null,
          image_url: '',
          featured: false,
          status: 'active',
          track_quantity: true,
          has_variants: false
        })
        setImagePreview(null)
        setImageUploadType('file')
        fetchProducts()
        alert(t('admin.productAdded'))
      } else {
        alert(data.message || t('admin.errorAddingProduct'))
      }
    } catch (error) {
      console.error('Error adding product:', error)
      alert(t('admin.errorAddingProduct'))
    }
  }

  const handleEdit = (product) => {
    setEditProduct(product)
    setFormData({
      name_en: product.name_en || '',
      name_ar: product.name_ar || '',
      description_en: product.description_en || '',
      description_ar: product.description_ar || '',
      price: product.price,
      stock: product.stock,
      category_id: product.category_id,
      brand: product.brand,
      sku: product.sku,
      image: null,
      image_url: product.primary_image_url || '',
      featured: product.featured || false,
      status: product.status || 'active',
      track_quantity: product.track_quantity ?? true,
      has_variants: product.has_variants ?? false
    })
    setImagePreview(product.primary_image_url || null)
    setShowEditModal(true)
  }

  const handleUpdate = async (e) => {
    e.preventDefault()

    try {
      const token = localStorage.getItem('token')
      const formDataToSend = new FormData()
      formDataToSend.append('name_en', formData.name_en)
      formDataToSend.append('name_ar', formData.name_ar)
      formDataToSend.append('description_en', formData.description_en)
      formDataToSend.append('description_ar', formData.description_ar)
      formDataToSend.append('price', formData.price)
      formDataToSend.append('stock', parseInt(formData.stock) || 0)
      formDataToSend.append('category_id', formData.category_id || '')
      formDataToSend.append('brand', formData.brand || '')
      formDataToSend.append('sku', formData.sku || '')
      formDataToSend.append('featured', formData.featured ? '1' : '0')
      formDataToSend.append('status', formData.status)
      formDataToSend.append('track_quantity', formData.track_quantity ? '1' : '0')
      formDataToSend.append('has_variants', formData.has_variants ? '1' : '0')
      if (imageUploadType === 'file' && formData.image) {
        formDataToSend.append('image', formData.image)
      } else if (imageUploadType === 'url' && formData.image_url) {
        formDataToSend.append('image_url', formData.image_url)
      }

      const response = await fetch(`http://localhost/ecommerce-store1/backend/public/api/admin/products/${editProduct.id}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formDataToSend
      })

      const data = await response.json()

      if (data.success) {
        setShowEditModal(false)
        setEditProduct(null)
        setFormData({
          name_en: '',
          name_ar: '',
          description_en: '',
          description_ar: '',
          price: '',
          stock: '',
          category_id: '',
          brand: '',
          sku: '',
          image: null,
          image_url: '',
          featured: false,
          status: 'active',
          track_quantity: true,
          has_variants: false
        })
        setImagePreview(null)
        setImageUploadType('file')
        fetchProducts()
        alert(t('admin.productUpdated'))
      } else {
        alert(data.message || t('admin.errorUpdatingProduct'))
      }
    } catch (error) {
      console.error('Error updating product:', error)
      alert(t('admin.errorUpdatingProduct'))
    }
  }

  const handleDelete = async (productId) => {
    if (!confirm(t('admin.confirmDeleteProduct'))) return

    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`http://localhost/ecommerce-store1/backend/public/api/admin/products/${productId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      const data = await response.json()

      if (data.success) {
        fetchProducts()
        alert(t('admin.productDeleted'))
      } else {
        alert(data.message || t('admin.errorDeletingProduct'))
      }
    } catch (error) {
      console.error('Error deleting product:', error)
      alert(t('admin.errorDeletingProduct'))
    }
  }

  const handleViewDetails = (product) => {
    setSelectedProduct(product)
    setShowDetailsModal(true)
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="bg-gradient-to-r from-slate-700 via-indigo-700 to-purple-700 rounded-2xl shadow-xl p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                  {t('admin.products')}
                </h1>
                <p className="text-white/80 text-sm sm:text-base">
                  {products.length} {t('admin.products')}
                </p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center justify-center space-x-2 rtl:space-x-reverse px-6 py-3 bg-white text-indigo-600 rounded-xl font-semibold hover:bg-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto"
              >
                <Plus className="w-5 h-5" />
                <span>{t('admin.addProduct')}</span>
              </button>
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
              placeholder={t('products.search')}
              className="w-full pl-10 rtl:pr-10 rtl:pl-4 pr-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
            />
          </div>
          <button className="flex items-center justify-center space-x-2 rtl:space-x-reverse px-6 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 font-medium transition-all duration-200 w-full sm:w-auto">
            <Filter className="w-5 h-5" />
            <span>{t('common.filter')}</span>
          </button>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-indigo-50 dark:from-gray-700 dark:to-indigo-900/30">
              <tr>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('products.product')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('products.price')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('products.stock')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('categories.category')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('admin.status')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('common.actions')}
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-100 dark:divide-gray-700">
              {products.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-16 text-center text-gray-500 dark:text-gray-400">
                    <div className="w-20 h-20 bg-gradient-to-br from-indigo-100 to-indigo-200 dark:from-indigo-900/30 dark:to-indigo-800/30 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <Package className="w-10 h-10 text-indigo-500" />
                    </div>
                    <p className="text-lg font-semibold">{t('admin.noProductsYet')}</p>
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-4">
                        {product.primary_image_url ? (
                          <img
                            src={product.primary_image_url.startsWith('http') ? product.primary_image_url : `http://localhost/ecommerce-store1/backend/public/${product.primary_image_url}`}
                            alt={product.name_en}
                            className="w-12 h-12 object-cover rounded-full shadow-md border-2 border-indigo-200 hover:border-indigo-400 transition-colors"
                          />
                        ) : (
                          <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-indigo-200 dark:from-indigo-900/30 dark:to-indigo-800/30 rounded-full flex items-center justify-center border-2 border-indigo-200 shadow-md">
                            <Package className="w-6 h-6 text-indigo-500" />
                          </div>
                        )}
                        <div>
                          <div className="text-sm font-bold text-gray-900 dark:text-white mb-1">
                            {i18n.language === 'ar' ? (product.name_ar || product.name_en || product.name) : (product.name_en || product.name_ar || product.name)}
                          </div>
                          <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                            {product.sku}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                        ${product.price}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${
                        product.stock > 10
                          ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-sm'
                          : product.stock > 0
                          ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-sm'
                          : 'bg-gradient-to-r from-red-500 to-rose-500 text-white shadow-sm'
                      }`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900 dark:text-white">
                        {i18n.language === 'ar'
                          ? (product.category?.name_ar || product.category?.name_en || product.category?.name || '-')
                          : (product.category?.name_en || product.category?.name_ar || product.category?.name || '-')}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        {product.status === 'active' ? (
                          <span className="inline-flex px-3 py-1 text-xs font-bold rounded-full bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-sm">
                            {t('admin.active')}
                          </span>
                        ) : (
                          <span className="inline-flex px-3 py-1 text-xs font-bold rounded-full bg-gradient-to-r from-gray-500 to-slate-500 text-white shadow-sm">
                            {t('common.inactive')}
                          </span>
                        )}
                        {product.featured && (
                          <span className="inline-flex px-3 py-1 text-xs font-bold rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-sm">
                            {t('admin.featured')}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <button
                          onClick={() => handleViewDetails(product)}
                          className="flex items-center space-x-2 rtl:space-x-reverse px-3 py-2 bg-gradient-to-r from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30 text-blue-600 dark:text-blue-400 rounded-lg hover:from-blue-200 hover:to-blue-300 dark:hover:from-blue-800/50 dark:hover:to-blue-700/50 transition-all duration-200"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleEdit(product)}
                          className="flex items-center space-x-2 rtl:space-x-reverse px-3 py-2 bg-gradient-to-r from-indigo-100 to-indigo-200 dark:from-indigo-900/30 dark:to-indigo-800/30 text-indigo-600 dark:text-indigo-400 rounded-lg hover:from-indigo-200 hover:to-indigo-300 dark:hover:from-indigo-800/50 dark:hover:to-indigo-700/50 transition-all duration-200"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="flex items-center space-x-2 rtl:space-x-reverse px-3 py-2 bg-gradient-to-r from-red-100 to-red-200 dark:from-red-900/30 dark:to-red-800/30 text-red-600 dark:text-red-400 rounded-lg hover:from-red-200 hover:to-red-300 dark:hover:from-red-800/50 dark:hover:to-red-700/50 transition-all duration-200"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b dark:border-gray-700 bg-gradient-to-r from-slate-700 via-indigo-700 to-purple-700 rounded-t-2xl">
              <h2 className="text-xl font-bold text-white">
                {t('admin.addProduct')}
              </h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-white hover:text-gray-200"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('common.nameEn')}
                </label>
                <input
                  type="text"
                  value={formData.name_en}
                  onChange={(e) => setFormData({...formData, name_en: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('common.nameAr')}
                </label>
                <input
                  type="text"
                  value={formData.name_ar}
                  onChange={(e) => setFormData({...formData, name_ar: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('common.descriptionEn')}
                </label>
                <textarea
                  value={formData.description_en}
                  onChange={(e) => setFormData({...formData, description_en: e.target.value})}
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('common.descriptionAr')}
                </label>
                <textarea
                  value={formData.description_ar}
                  onChange={(e) => setFormData({...formData, description_ar: e.target.value})}
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('products.price')}
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('products.stock')}
                  </label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({...formData, stock: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('products.brand')}
                  </label>
                  <input
                    type="text"
                    value={formData.brand}
                    onChange={(e) => setFormData({...formData, brand: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('products.sku')}
                  </label>
                  <input
                    type="text"
                    value={formData.sku}
                    onChange={(e) => setFormData({...formData, sku: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('categories.category')}
                </label>
                <select
                  value={formData.category_id}
                  onChange={(e) => setFormData({...formData, category_id: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent appearance-none cursor-pointer hover:border-indigo-400 dark:hover:border-indigo-400"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%239333ea' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                    backgroundPosition: 'right 0.5rem center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '1.5em 1.5em',
                    paddingRight: '2.5rem'
                  }}
                >
                  <option value="">{t('products.selectCategory')}</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{i18n.language === 'ar' ? (cat.name_ar || cat.name_en) : (cat.name_en || cat.name_ar)}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('products.image')}
                </label>
                <div className="flex gap-4 mb-3">
                  <button
                    type="button"
                    onClick={() => setImageUploadType('file')}
                    className={`flex-1 px-4 py-2 rounded-lg font-medium ${
                      imageUploadType === 'file'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {t('admin.uploadFile')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setImageUploadType('url')}
                    className={`flex-1 px-4 py-2 rounded-lg font-medium ${
                      imageUploadType === 'url'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {t('admin.imageUrl')}
                  </button>
                </div>
                {imageUploadType === 'file' ? (
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0]
                      if (file) {
                        setFormData({...formData, image: file, image_url: ''})
                        setImagePreview(URL.createObjectURL(file))
                      }
                    }}
                    className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-indigo-100 file:text-indigo-700 file:cursor-pointer hover:file:bg-indigo-200"
                  />
                ) : (
                  <input
                    type="url"
                    value={formData.image_url}
                    onChange={(e) => {
                      setFormData({...formData, image_url: e.target.value, image: null})
                      setImagePreview(e.target.value)
                    }}
                    placeholder="https://example.com/image.jpg"
                    className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                )}
                {imagePreview && (
                  <div className="mt-4 flex justify-center">
                    <img src={imagePreview} alt={t('common.preview')} className="w-32 h-32 object-cover rounded-xl shadow-lg border-2 border-indigo-200" />
                  </div>
                )}
              </div>

              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <input
                  type="checkbox"
                  id="featured"
                  checked={formData.featured}
                  onChange={(e) => setFormData({...formData, featured: e.target.checked})}
                  className="w-5 h-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                />
                <label htmlFor="featured" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {t('admin.featured')}
                </label>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('admin.status')}
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent appearance-none cursor-pointer hover:border-indigo-400 dark:hover:border-indigo-400"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%239333ea' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                      backgroundPosition: 'right 0.5rem center',
                      backgroundRepeat: 'no-repeat',
                      backgroundSize: '1.5em 1.5em',
                      paddingRight: '2.5rem'
                    }}
                  >
                    <option value="active">{t('admin.active')}</option>
                    <option value="inactive">{t('admin.inactive')}</option>
                  </select>
                </div>

                <div className="flex items-center space-x-3 rtl:space-x-reverse pt-4">
                  <input
                    type="checkbox"
                    id="track_quantity"
                    checked={formData.track_quantity}
                    onChange={(e) => setFormData({...formData, track_quantity: e.target.checked})}
                    className="w-5 h-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                  />
                  <label htmlFor="track_quantity" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t('admin.trackQuantity')}
                  </label>
                </div>
              </div>

              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <input
                  type="checkbox"
                  id="has_variants"
                  checked={formData.has_variants}
                  onChange={(e) => setFormData({...formData, has_variants: e.target.checked})}
                  className="w-5 h-5 text-purple-600 rounded border-gray-300 focus:ring-indigo-500"
                />
                <label htmlFor="has_variants" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {t('admin.hasVariants')}
                </label>
              </div>

              <div className="flex justify-end space-x-3 rtl:space-x-reverse pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-6 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium"
                >
                  {t('common.cancel')}
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-slate-700 via-indigo-700 to-purple-700 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 font-medium shadow-lg"
                >
                  {t('common.save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Product Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b dark:border-gray-700 bg-gradient-to-r from-slate-700 via-indigo-700 to-purple-700 rounded-t-2xl">
              <h2 className="text-xl font-bold text-white">
                {t('admin.editProduct')}
              </h2>
              <button
                onClick={() => setShowEditModal(false)}
                className="text-white hover:text-gray-200"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleUpdate} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('common.nameEn')}
                </label>
                <input
                  type="text"
                  value={formData.name_en}
                  onChange={(e) => setFormData({...formData, name_en: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('common.nameAr')}
                </label>
                <input
                  type="text"
                  value={formData.name_ar}
                  onChange={(e) => setFormData({...formData, name_ar: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('common.descriptionEn')}
                </label>
                <textarea
                  value={formData.description_en}
                  onChange={(e) => setFormData({...formData, description_en: e.target.value})}
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('common.descriptionAr')}
                </label>
                <textarea
                  value={formData.description_ar}
                  onChange={(e) => setFormData({...formData, description_ar: e.target.value})}
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('products.price')}
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('products.stock')}
                  </label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({...formData, stock: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('products.brand')}
                  </label>
                  <input
                    type="text"
                    value={formData.brand}
                    onChange={(e) => setFormData({...formData, brand: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('products.sku')}
                  </label>
                  <input
                    type="text"
                    value={formData.sku}
                    onChange={(e) => setFormData({...formData, sku: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('categories.category')}
                </label>
                <select
                  value={formData.category_id}
                  onChange={(e) => setFormData({...formData, category_id: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent appearance-none cursor-pointer hover:border-indigo-400 dark:hover:border-indigo-400"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%239333ea' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                    backgroundPosition: 'right 0.5rem center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '1.5em 1.5em',
                    paddingRight: '2.5rem'
                  }}
                >
                  <option value="">{t('products.selectCategory')}</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{i18n.language === 'ar' ? (cat.name_ar || cat.name_en) : (cat.name_en || cat.name_ar)}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('products.image')}
                </label>
                <div className="flex gap-4 mb-3">
                  <button
                    type="button"
                    onClick={() => setImageUploadType('file')}
                    className={`flex-1 px-4 py-2 rounded-lg font-medium ${
                      imageUploadType === 'file'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {t('admin.uploadFile')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setImageUploadType('url')}
                    className={`flex-1 px-4 py-2 rounded-lg font-medium ${
                      imageUploadType === 'url'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {t('admin.imageUrl')}
                  </button>
                </div>
                {imageUploadType === 'file' ? (
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0]
                      if (file) {
                        setFormData({...formData, image: file, image_url: ''})
                        setImagePreview(URL.createObjectURL(file))
                      }
                    }}
                    className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-indigo-100 file:text-indigo-700 file:cursor-pointer hover:file:bg-indigo-200"
                  />
                ) : (
                  <input
                    type="url"
                    value={formData.image_url}
                    onChange={(e) => {
                      setFormData({...formData, image_url: e.target.value, image: null})
                      setImagePreview(e.target.value)
                    }}
                    placeholder="https://example.com/image.jpg"
                    className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                )}
                {(imagePreview || editProduct?.primary_image_url) && (
                  <div className="mt-4 flex justify-center">
                    <img src={imagePreview || editProduct?.primary_image_url} alt={t('common.preview')} className="w-32 h-32 object-cover rounded-xl shadow-lg border-2 border-indigo-200" />
                  </div>
                )}
              </div>

              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <input
                  type="checkbox"
                  id="featured_edit"
                  checked={formData.featured}
                  onChange={(e) => setFormData({...formData, featured: e.target.checked})}
                  className="w-5 h-5 text-purple-600 rounded border-gray-300 focus:ring-indigo-500"
                />
                <label htmlFor="featured_edit" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {t('admin.featured')}
                </label>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('admin.status')}
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent appearance-none cursor-pointer hover:border-indigo-400 dark:hover:border-indigo-400"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%239333ea' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                      backgroundPosition: 'right 0.5rem center',
                      backgroundRepeat: 'no-repeat',
                      backgroundSize: '1.5em 1.5em',
                      paddingRight: '2.5rem'
                    }}
                  >
                    <option value="active">{t('admin.active')}</option>
                    <option value="inactive">{t('admin.inactive')}</option>
                  </select>
                </div>

                <div className="flex items-center space-x-3 rtl:space-x-reverse pt-4">
                  <input
                    type="checkbox"
                    id="track_quantity_edit"
                    checked={formData.track_quantity}
                    onChange={(e) => setFormData({...formData, track_quantity: e.target.checked})}
                    className="w-5 h-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                  />
                  <label htmlFor="track_quantity_edit" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t('admin.trackQuantity')}
                  </label>
                </div>
              </div>

              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <input
                  type="checkbox"
                  id="has_variants_edit"
                  checked={formData.has_variants}
                  onChange={(e) => setFormData({...formData, has_variants: e.target.checked})}
                  className="w-5 h-5 text-purple-600 rounded border-gray-300 focus:ring-indigo-500"
                />
                <label htmlFor="has_variants_edit" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {t('admin.hasVariants')}
                </label>
              </div>

              <div className="flex justify-end space-x-3 rtl:space-x-reverse pt-4">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-6 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium"
                >
                  {t('common.cancel')}
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-slate-700 via-indigo-700 to-purple-700 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 font-medium shadow-lg"
                >
                  {t('common.update')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Product Details Modal */}
      {showDetailsModal && selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b dark:border-gray-700 bg-gradient-to-r from-slate-700 via-indigo-700 to-purple-700 rounded-t-2xl">
              <h2 className="text-xl font-bold text-white">
                {t('admin.productDetails')}
              </h2>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="text-white hover:text-gray-200"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              {selectedProduct.primary_image_url && (
                <div className="flex justify-center mb-4">
                  <img
                    src={selectedProduct.primary_image_url.startsWith('http') ? selectedProduct.primary_image_url : `http://localhost/ecommerce-store1/backend/public/${selectedProduct.primary_image_url}`}
                    alt={selectedProduct.name_en}
                    className="w-48 h-48 object-cover rounded-2xl shadow-xl border-4 border-purple-200"
                  />
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                    {t('common.nameEn')}
                  </label>
                  <p className="text-gray-900 dark:text-white font-semibold">{selectedProduct.name_en}</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                    {t('common.nameAr')}
                  </label>
                  <p className="text-gray-900 dark:text-white font-semibold">{selectedProduct.name_ar}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                    {t('products.price')}
                  </label>
                  <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">${selectedProduct.price}</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                    {t('products.stock')}
                  </label>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${
                    selectedProduct.stock > 10
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                      : selectedProduct.stock > 0
                      ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400'
                      : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                  }`}>
                    {selectedProduct.stock}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                    {t('products.brand')}
                  </label>
                  <p className="text-gray-900 dark:text-white font-semibold">{selectedProduct.brand || '-'}</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                    {t('products.sku')}
                  </label>
                  <p className="text-gray-900 dark:text-white font-semibold">{selectedProduct.sku || '-'}</p>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                  {t('categories.category')}
                </label>
                <p className="text-gray-900 dark:text-white font-semibold">
                  {i18n.language === 'ar'
                    ? (selectedProduct.category?.name_ar || selectedProduct.category?.name_en || selectedProduct.category?.name || '-')
                    : (selectedProduct.category?.name_en || selectedProduct.category?.name_ar || selectedProduct.category?.name || '-')}
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                  {t('common.descriptionEn')}
                </label>
                <p className="text-gray-900 dark:text-white">{selectedProduct.description_en || '-'}</p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                  {t('common.descriptionAr')}
                </label>
                <p className="text-gray-900 dark:text-white">{selectedProduct.description_ar || '-'}</p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                    {t('admin.condition')}
                  </label>
                  <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                    selectedProduct.status === 'active'
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                  }`}>
                    {selectedProduct.status === 'active' ? (t('admin.new')) : (t('admin.old'))}
                  </span>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                    {t('admin.featured')}
                  </label>
                  <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                    selectedProduct.featured
                      ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                  }`}>
                    {selectedProduct.featured ? (t('admin.yes')) : (t('admin.no'))}
                  </span>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                    {t('admin.trackQuantity')}
                  </label>
                  <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                    selectedProduct.track_quantity
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                  }`}>
                    {selectedProduct.track_quantity ? (t('admin.yes')) : (t('admin.no'))}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex justify-end p-6 border-t dark:border-gray-700">
              <button
                onClick={() => setShowDetailsModal(false)}
                className="px-6 py-3 bg-gradient-to-r from-slate-700 via-indigo-700 to-purple-700 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 font-medium shadow-lg"
              >
                {t('common.close')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Products
