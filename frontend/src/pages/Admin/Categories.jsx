import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Plus, Edit, Trash2, Tag, X } from 'lucide-react'

const Categories = () => {
  const { t, i18n } = useTranslation()
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [categories, setCategories] = useState([])
  const [formData, setFormData] = useState({
    name_en: '',
    name_ar: '',
    description_en: '',
    description_ar: '',
    parent_id: '',
    image: null,
    image_url: '',
    is_featured: false,
    sort_order: 0
  })
  const [imagePreview, setImagePreview] = useState(null)
  const [imageUploadType, setImageUploadType] = useState('file')
  const [editCategory, setEditCategory] = useState(null)

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/categories')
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
      formDataToSend.append('parent_id', formData.parent_id)
      formDataToSend.append('is_featured', formData.is_featured ? '1' : '0')
      formDataToSend.append('sort_order', formData.sort_order)
      if (imageUploadType === 'file' && formData.image) {
        formDataToSend.append('image', formData.image)
      } else if (imageUploadType === 'url' && formData.image_url) {
        formDataToSend.append('image_url', formData.image_url)
      }

      const response = await fetch('/api/admin/categories', {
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
          parent_id: '',
          image: null,
          image_url: '',
          is_featured: false,
          sort_order: 0
        })
        setImagePreview(null)
        setImageUploadType('file')
        fetchCategories()
        alert(t('admin.categoryAdded') || 'Category added successfully')
      } else {
        alert(data.message || t('admin.errorAddingCategory'))
      }
    } catch (error) {
      console.error('Error adding category:', error)
      alert(t('admin.errorAddingCategory') || 'Error adding category')
    }
  }

  const handleEdit = (category) => {
    setEditCategory(category)
    setFormData({
      name_en: category.name_en || '',
      name_ar: category.name_ar || '',
      description_en: category.description_en || '',
      description_ar: category.description_ar || '',
      parent_id: category.parent_id || '',
      image: null,
      image_url: category.image || '',
      is_featured: category.is_featured || false,
      sort_order: category.sort_order || 0
    })
    setImagePreview(category.image || null)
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
      formDataToSend.append('parent_id', formData.parent_id)
      formDataToSend.append('is_featured', formData.is_featured ? '1' : '0')
      formDataToSend.append('sort_order', formData.sort_order)
      if (imageUploadType === 'file' && formData.image) {
        formDataToSend.append('image', formData.image)
      } else if (imageUploadType === 'url' && formData.image_url) {
        formDataToSend.append('image_url', formData.image_url)
      }

      const response = await fetch(`/api/admin/categories/${editCategory.id}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formDataToSend
      })

      const data = await response.json()

      if (data.success) {
        setShowEditModal(false)
        setEditCategory(null)
        setFormData({
          name_en: '',
          name_ar: '',
          description_en: '',
          description_ar: '',
          parent_id: '',
          image: null,
          image_url: '',
          is_featured: false,
          sort_order: 0
        })
        setImagePreview(null)
        setImageUploadType('file')
        fetchCategories()
        alert(t('admin.categoryUpdated') || 'Category updated successfully')
      } else {
        alert(data.message || t('admin.errorUpdatingCategory'))
      }
    } catch (error) {
      console.error('Error updating category:', error)
      alert(t('admin.errorUpdatingCategory') || 'Error updating category')
    }
  }

  const handleDelete = async (categoryId) => {
    if (!confirm(t('admin.confirmDeleteCategory') || 'Are you sure you want to delete this category?')) return

    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/admin/categories/${categoryId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      
      const data = await response.json()
      
      if (data.success) {
        fetchCategories()
        alert(t('admin.categoryDeleted') || 'Category deleted successfully')
      } else {
        alert(data.message || t('admin.errorDeletingCategory'))
      }
    } catch (error) {
      console.error('Error deleting category:', error)
      alert(t('admin.errorDeletingCategory') || 'Error deleting category')
    }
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
                  {t('admin.categories')}
                </h1>
                <p className="text-white/80 text-sm sm:text-base">
                  {categories.length} {t('categories.categories')}
                </p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center justify-center space-x-2 rtl:space-x-reverse px-6 py-3 bg-white text-indigo-600 rounded-xl font-semibold hover:bg-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto"
              >
                <Plus className="w-5 h-5" />
                <span>{t('admin.addCategory')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-indigo-50 dark:from-gray-700 dark:to-indigo-900/30">
              <tr>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('products.image')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('categories.name')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('categories.description')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('categories.parent')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('categories.products')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('common.actions')}
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-100 dark:divide-gray-700">
              {categories.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-16 text-center text-gray-500 dark:text-gray-400">
                    <div className="w-20 h-20 bg-gradient-to-br from-indigo-100 to-indigo-200 dark:from-indigo-900/30 dark:to-indigo-800/30 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <Tag className="w-10 h-10 text-indigo-500" />
                    </div>
                    <p className="text-lg font-semibold">{t('admin.noCategoriesYet')}</p>
                  </td>
                </tr>
              ) : (
                categories.map((category) => (
                  <tr key={category.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      {category.image ? (
                        <img
                          src={category.image.startsWith('http') ? category.image : `http://localhost/ecommerce-store1/backend/public/${category.image}`}
                          alt={i18n.language === 'ar' ? (category.name_ar || category.name_en) : (category.name_en || category.name_ar)}
                          className="w-12 h-12 object-cover rounded-full shadow-md border-2 border-indigo-200 hover:border-indigo-400 transition-colors"
                        />
                      ) : (
                        <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-indigo-200 dark:from-indigo-900/30 dark:to-indigo-800/30 rounded-full flex items-center justify-center border-2 border-indigo-200 shadow-md">
                          <Tag className="w-6 h-6 text-indigo-500" />
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-bold text-gray-900 dark:text-white mb-1">
                        {i18n.language === 'ar'
                          ? (category.name_ar || category.name_en || category.name)
                          : (category.name_en || category.name_ar || category.name)}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                        {category.slug}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-gray-900 dark:text-white max-w-xs">
                        {i18n.language === 'ar'
                          ? (category.description_ar || category.description_en || category.description || '-')
                          : (category.description_en || category.description_ar || category.description || '-')}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900 dark:text-white">
                        {i18n.language === 'ar'
                          ? (category.parent?.name_ar || category.parent?.name_en || category.parent?.name || '-')
                          : (category.parent?.name_en || category.parent?.name_ar || category.parent?.name || '-')}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-sm">
                        {category.products_count || 0}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-3 rtl:space-x-reverse">
                        <button
                          onClick={() => handleEdit(category)}
                          className="flex items-center space-x-2 rtl:space-x-reverse px-3 py-2 bg-gradient-to-r from-indigo-100 to-indigo-200 dark:from-indigo-900/30 dark:to-indigo-800/30 text-indigo-600 dark:text-indigo-400 rounded-lg hover:from-indigo-200 hover:to-indigo-300 dark:hover:from-indigo-800/50 dark:hover:to-indigo-700/50 transition-all duration-200"
                        >
                          <Edit className="w-4 h-4" />
                          <span>{t('common.edit')}</span>
                        </button>
                        <button
                          onClick={() => handleDelete(category.id)}
                          className="flex items-center space-x-2 rtl:space-x-reverse px-3 py-2 bg-gradient-to-r from-red-100 to-red-200 dark:from-red-900/30 dark:to-red-800/30 text-red-600 dark:text-red-400 rounded-lg hover:from-red-200 hover:to-red-300 dark:hover:from-red-800/50 dark:hover:to-red-700/50 transition-all duration-200"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>{t('common.delete')}</span>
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

      {/* Add Category Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b dark:border-gray-700 bg-gradient-to-r from-slate-700 via-indigo-700 to-purple-700 rounded-t-2xl">
              <h2 className="text-xl font-bold text-white">
                {t('admin.addCategory')}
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
                  rows={3}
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
                  rows={3}
                  className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('categories.parent')}
                </label>
                <select
                  value={formData.parent_id}
                  onChange={(e) => setFormData({...formData, parent_id: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent appearance-none cursor-pointer hover:border-indigo-400 dark:hover:border-indigo-400"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236366f1' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                    backgroundPosition: 'right 0.5rem center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '1.5em 1.5em',
                    paddingRight: '2.5rem'
                  }}
                >
                  <option value="">{t('categories.noParent')}</option>
                  {categories.filter(c => c.id !== editCategory?.id).map((cat) => (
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
                  <div className="relative">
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
                  </div>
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
                  id="is_featured"
                  checked={formData.is_featured}
                  onChange={(e) => setFormData({...formData, is_featured: e.target.checked})}
                  className="w-5 h-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                />
                <label htmlFor="is_featured" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {t('admin.featured')}
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('admin.sortOrder')}
                </label>
                <input
                  type="number"
                  value={formData.sort_order}
                  onChange={(e) => setFormData({...formData, sort_order: parseInt(e.target.value) || 0})}
                  min="0"
                  className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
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
                  className="px-6 py-3 bg-gradient-to-r from-slate-700 via-indigo-700 to-purple-700 text-white rounded-xl hover:from-slate-800 hover:via-indigo-800 hover:to-purple-800 font-medium shadow-lg"
                >
                  {t('common.save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Category Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b dark:border-gray-700 bg-gradient-to-r from-slate-700 via-indigo-700 to-purple-700 rounded-t-2xl">
              <h2 className="text-xl font-bold text-white">
                {t('admin.editCategory')}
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
                  rows={3}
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
                  rows={3}
                  className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('categories.parent')}
                </label>
                <select
                  value={formData.parent_id}
                  onChange={(e) => setFormData({...formData, parent_id: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent appearance-none cursor-pointer hover:border-indigo-400 dark:hover:border-indigo-400"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236366f1' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                    backgroundPosition: 'right 0.5rem center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '1.5em 1.5em',
                    paddingRight: '2.5rem'
                  }}
                >
                  <option value="">{t('categories.noParent')}</option>
                  {categories.filter(c => c.id !== editCategory?.id).map((cat) => (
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
                  <div className="relative">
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
                  </div>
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
                {(imagePreview || editCategory?.image) && (
                  <div className="mt-4 flex justify-center">
                    <img
                      src={imagePreview || (editCategory?.image?.startsWith('http') ? editCategory?.image : `http://localhost/ecommerce-store1/backend/public/${editCategory?.image}`)}
                      alt="Preview"
                      className="w-32 h-32 object-cover rounded-xl shadow-lg border-2 border-indigo-200"
                    />
                  </div>
                )}
              </div>

              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <input
                  type="checkbox"
                  id="is_featured_edit"
                  checked={formData.is_featured}
                  onChange={(e) => setFormData({...formData, is_featured: e.target.checked})}
                  className="w-5 h-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                />
                <label htmlFor="is_featured_edit" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {t('admin.featured')}
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('admin.sortOrder')}
                </label>
                <input
                  type="number"
                  value={formData.sort_order}
                  onChange={(e) => setFormData({...formData, sort_order: parseInt(e.target.value) || 0})}
                  min="0"
                  className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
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
                  className="px-6 py-3 bg-gradient-to-r from-slate-700 via-indigo-700 to-purple-700 text-white rounded-xl hover:from-slate-800 hover:via-indigo-800 hover:to-purple-800 font-medium shadow-lg"
                >
                  {t('common.update')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Categories
