import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Plus, Search, Edit, Trash2, X, Eye, Image as ImageIcon, Megaphone } from 'lucide-react'

const Advertisements = () => {
  const { t, i18n } = useTranslation()
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [advertisements, setAdvertisements] = useState([])
  const [formData, setFormData] = useState({
    title_ar: '',
    title_en: '',
    description_ar: '',
    description_en: '',
    image: null,
    link: '',
    position: 'home_hero',
    is_active: true,
    start_date: '',
    end_date: ''
  })
  const [imagePreview, setImagePreview] = useState(null)
  const [editAdvertisement, setEditAdvertisement] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetchAdvertisements()
  }, [])

  const fetchAdvertisements = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost/ecommerce-store1/backend/public/api/admin/advertisements', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      const data = await response.json()
      if (data.success) {
        setAdvertisements(data.data.advertisements || [])
      }
    } catch (error) {
      console.error('Error fetching advertisements:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      const token = localStorage.getItem('token')
      const formDataToSend = new FormData()
      formDataToSend.append('title_ar', formData.title_ar)
      formDataToSend.append('title_en', formData.title_en)
      formDataToSend.append('description_ar', formData.description_ar)
      formDataToSend.append('description_en', formData.description_en)
      formDataToSend.append('link', formData.link)
      formDataToSend.append('position', formData.position)
      formDataToSend.append('is_active', formData.is_active ? 1 : 0)
      if (formData.start_date) {
        formDataToSend.append('start_date', formData.start_date)
      }
      if (formData.end_date) {
        formDataToSend.append('end_date', formData.end_date)
      }
      if (formData.image) {
        formDataToSend.append('image', formData.image)
      }

      const response = await fetch('http://localhost/ecommerce-store1/backend/public/api/admin/advertisements', {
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
          title_ar: '',
          title_en: '',
          description_ar: '',
          description_en: '',
          image: null,
          link: '',
          position: 'home_hero',
          is_active: true,
          start_date: '',
          end_date: ''
        })
        setImagePreview(null)
        fetchAdvertisements()
        alert(t('admin.advertisementAdded'))
      } else {
        alert(data.message || t('common.error'))
      }
    } catch (error) {
      console.error('Error adding advertisement:', error)
      alert(t('common.error'))
    }
  }

  const handleEdit = async (e) => {
    e.preventDefault()
    
    try {
      const token = localStorage.getItem('token')
      const formDataToSend = new FormData()
      formDataToSend.append('title_ar', formData.title_ar)
      formDataToSend.append('title_en', formData.title_en)
      formDataToSend.append('description_ar', formData.description_ar)
      formDataToSend.append('description_en', formData.description_en)
      formDataToSend.append('link', formData.link)
      formDataToSend.append('position', formData.position)
      formDataToSend.append('is_active', formData.is_active ? 1 : 0)
      if (formData.start_date) {
        formDataToSend.append('start_date', formData.start_date.split('T')[0])
      }
      if (formData.end_date) {
        formDataToSend.append('end_date', formData.end_date.split('T')[0])
      }
      if (formData.image) {
        formDataToSend.append('image', formData.image)
      }
      formDataToSend.append('_method', 'PUT')

      const response = await fetch(`http://localhost/ecommerce-store1/backend/public/api/v1/admin/advertisements/${editAdvertisement.id}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formDataToSend
      })
      
      const data = await response.json()
      
      if (data.success) {
        setShowEditModal(false)
        setEditAdvertisement(null)
        setFormData({
          title_ar: '',
          title_en: '',
          description_ar: '',
          description_en: '',
          image: null,
          link: '',
          position: 'home_hero',
          is_active: true,
          start_date: '',
          end_date: ''
        })
        setImagePreview(null)
        fetchAdvertisements()
        alert(t('admin.advertisementUpdated'))
      } else {
        alert(data.message || t('common.error'))
      }
    } catch (error) {
      console.error('Error updating advertisement:', error)
      alert(t('common.error'))
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm(t('admin.confirmDeleteAdvertisement'))) {
      return
    }

    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`http://localhost/ecommerce-store1/backend/public/api/admin/advertisements/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      
      const data = await response.json()
      
      if (data.success) {
        fetchAdvertisements()
        alert(t('admin.advertisementDeleted'))
      } else {
        alert(data.message || t('common.error'))
      }
    } catch (error) {
      console.error('Error deleting advertisement:', error)
      alert(t('common.error'))
    }
  }

  const openEditModal = (advertisement) => {
    setEditAdvertisement(advertisement)
    setFormData({
      title_ar: advertisement.title_ar || '',
      title_en: advertisement.title_en || '',
      description_ar: advertisement.description_ar || '',
      description_en: advertisement.description_en || '',
      image: null,
      link: advertisement.link || '',
      position: advertisement.position || 'home_hero',
      is_active: advertisement.is_active === 1,
      start_date: advertisement.start_date || '',
      end_date: advertisement.end_date || ''
    })
    setImagePreview(advertisement.image_url || null)
    setShowEditModal(true)
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setFormData({ ...formData, image: file })
      setImagePreview(URL.createObjectURL(file))
    }
  }

  const filteredAdvertisements = advertisements.filter(ad => 
    (ad.title_ar && ad.title_ar.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (ad.title_en && ad.title_en.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Megaphone className="w-6 h-6 text-purple-600" />
            {t('admin.advertisements')}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            {t('admin.advertisementsDescription')}
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center space-x-2 rtl:space-x-reverse px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full hover:shadow-lg transition-all transform hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          <span>{t('admin.addAdvertisement')}</span>
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 rtl:right-3 rtl:left-auto top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder={t('admin.searchAdvertisements')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 rtl:pr-10 rtl:pl-4 pr-4 py-2 border-2 border-purple-200 dark:border-purple-500 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Advertisements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAdvertisements.map((advertisement) => (
          <div key={advertisement.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border-2 border-purple-200 dark:border-purple-500">
            <div className="relative aspect-video overflow-hidden">
              {advertisement.image_url ? (
                <img
                  src={advertisement.image_url}
                  alt={i18n.language === 'ar' ? advertisement.title_ar : advertisement.title_en}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 flex items-center justify-center">
                  <ImageIcon className="w-16 h-16 text-purple-400" />
                </div>
              )}
              <div className="absolute top-3 right-3 rtl:left-3 rtl:right-auto">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  advertisement.is_active === 1 
                    ? 'bg-green-500 text-white' 
                    : 'bg-red-500 text-white'
                }`}>
                  {advertisement.is_active === 1 ? t('common.active') : t('common.inactive')}
                </span>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                {i18n.language === 'ar' ? (advertisement.title_ar || advertisement.title_en) : (advertisement.title_en || advertisement.title_ar)}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                {i18n.language === 'ar' ? (advertisement.description_ar || advertisement.description_en) : (advertisement.description_en || advertisement.description_ar)}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {advertisement.position}
                </span>
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <button
                    onClick={() => openEditModal(advertisement)}
                    className="p-2 text-purple-600 hover:bg-purple-100 dark:hover:bg-purple-900/30 rounded-lg transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(advertisement.id)}
                    className="p-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Advertisements */}
      {filteredAdvertisements.length === 0 && (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-2xl border-2 border-purple-200 dark:border-purple-500">
          <Megaphone className="w-16 h-16 text-purple-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {t('admin.noAdvertisements')}
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {t('admin.noAdvertisementsDescription')}
          </p>
        </div>
      )}

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white dark:bg-gray-800 p-6 border-b dark:border-gray-700 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {t('admin.addAdvertisement')}
              </h2>
              <button
                onClick={() => {
                  setShowAddModal(false)
                  setFormData({
                    title_ar: '',
                    title_en: '',
                    description_ar: '',
                    description_en: '',
                    image: null,
                    link: '',
                    position: 'home_hero',
                    is_active: true,
                    start_date: '',
                    end_date: ''
                  })
                  setImagePreview(null)
                }}
                className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('common.titleAr')}
                  </label>
                  <input
                    type="text"
                    value={formData.title_ar}
                    onChange={(e) => setFormData({ ...formData, title_ar: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-purple-200 dark:border-purple-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('common.titleEn')} (English)
                  </label>
                  <input
                    type="text"
                    value={formData.title_en}
                    onChange={(e) => setFormData({ ...formData, title_en: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-purple-200 dark:border-purple-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('common.descriptionAr')}
                  </label>
                  <textarea
                    value={formData.description_ar}
                    onChange={(e) => setFormData({ ...formData, description_ar: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 border-2 border-purple-200 dark:border-purple-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('common.descriptionEn')} (English)
                  </label>
                  <textarea
                    value={formData.description_en}
                    onChange={(e) => setFormData({ ...formData, description_en: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 border-2 border-purple-200 dark:border-purple-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t('common.link')}
                </label>
                <input
                  type="url"
                  value={formData.link}
                  onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-purple-200 dark:border-purple-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t('common.position')}
                </label>
                <select
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-purple-200 dark:border-purple-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none cursor-pointer hover:border-purple-400 dark:hover:border-purple-400 transition-colors"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%239333ea' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                    backgroundPosition: 'right 0.5rem center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '1.5em 1.5em',
                    paddingRight: '2.5rem'
                  }}
                >
                  <option value="home_hero">{t('admin.homeHero')}</option>
                  <option value="home_sidebar">{t('admin.homeSidebar')}</option>
                  <option value="products_banner">{t('admin.productsBanner')}</option>
                  <option value="footer_banner">{t('admin.footerBanner')}</option>
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('common.startDate')}
                  </label>
                  <input
                    type="date"
                    value={formData.start_date}
                    onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-purple-200 dark:border-purple-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('common.endDate')}
                  </label>
                  <input
                    type="date"
                    value={formData.end_date}
                    onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-purple-200 dark:border-purple-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t('common.image')}
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full px-4 py-2 border-2 border-purple-200 dark:border-purple-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                {imagePreview && (
                  <div className="mt-2">
                    <img src={imagePreview} alt="Preview" className="w-full h-48 object-cover rounded-xl" />
                  </div>
                )}
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="is_active"
                  checked={formData.is_active}
                  onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                  className="w-4 h-4 text-purple-600 border-purple-300 rounded focus:ring-purple-500"
                />
                <label htmlFor="is_active" className="ml-2 rtl:mr-2 text-sm text-gray-700 dark:text-gray-300">
                  {t('common.active')}
                </label>
              </div>
              <div className="flex justify-end space-x-3 rtl:space-x-reverse pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false)
                    setFormData({
                      title_ar: '',
                      title_en: '',
                      description_ar: '',
                      description_en: '',
                      image: null,
                      link: '',
                      position: 'home_hero',
                      is_active: true,
                      start_date: '',
                      end_date: ''
                    })
                    setImagePreview(null)
                  }}
                  className="px-6 py-2 border-2 border-purple-200 dark:border-purple-500 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors"
                >
                  {t('common.cancel')}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:shadow-lg transition-all transform hover:scale-105"
                >
                  {t('common.save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white dark:bg-gray-800 p-6 border-b dark:border-gray-700 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {t('admin.editAdvertisement')}
              </h2>
              <button
                onClick={() => {
                  setShowEditModal(false)
                  setEditAdvertisement(null)
                  setFormData({
                    title_ar: '',
                    title_en: '',
                    description_ar: '',
                    description_en: '',
                    image: null,
                    link: '',
                    position: 'home_hero',
                    is_active: true,
                    start_date: '',
                    end_date: ''
                  })
                  setImagePreview(null)
                }}
                className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleEdit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('common.titleAr')}
                  </label>
                  <input
                    type="text"
                    value={formData.title_ar}
                    onChange={(e) => setFormData({ ...formData, title_ar: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-purple-200 dark:border-purple-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('common.titleEn')} (English)
                  </label>
                  <input
                    type="text"
                    value={formData.title_en}
                    onChange={(e) => setFormData({ ...formData, title_en: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-purple-200 dark:border-purple-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('common.descriptionAr')}
                  </label>
                  <textarea
                    value={formData.description_ar}
                    onChange={(e) => setFormData({ ...formData, description_ar: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 border-2 border-purple-200 dark:border-purple-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('common.descriptionEn')} (English)
                  </label>
                  <textarea
                    value={formData.description_en}
                    onChange={(e) => setFormData({ ...formData, description_en: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 border-2 border-purple-200 dark:border-purple-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t('common.link')}
                </label>
                <input
                  type="url"
                  value={formData.link}
                  onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-purple-200 dark:border-purple-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t('common.position')}
                </label>
                <select
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-purple-200 dark:border-purple-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none cursor-pointer hover:border-purple-400 dark:hover:border-purple-400 transition-colors"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%239333ea' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                    backgroundPosition: 'right 0.5rem center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '1.5em 1.5em',
                    paddingRight: '2.5rem'
                  }}
                >
                  <option value="home_hero">{t('admin.homeHero')}</option>
                  <option value="home_sidebar">{t('admin.homeSidebar')}</option>
                  <option value="products_banner">{t('admin.productsBanner')}</option>
                  <option value="footer_banner">{t('admin.footerBanner')}</option>
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('common.startDate')}
                  </label>
                  <input
                    type="date"
                    value={formData.start_date}
                    onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-purple-200 dark:border-purple-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('common.endDate')}
                  </label>
                  <input
                    type="date"
                    value={formData.end_date}
                    onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-purple-200 dark:border-purple-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t('common.image')}
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full px-4 py-2 border-2 border-purple-200 dark:border-purple-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                {imagePreview && (
                  <div className="mt-2">
                    <img src={imagePreview} alt="Preview" className="w-full h-48 object-cover rounded-xl" />
                  </div>
                )}
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="is_active_edit"
                  checked={formData.is_active}
                  onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                  className="w-4 h-4 text-purple-600 border-purple-300 rounded focus:ring-purple-500"
                />
                <label htmlFor="is_active_edit" className="ml-2 rtl:mr-2 text-sm text-gray-700 dark:text-gray-300">
                  {t('common.active')}
                </label>
              </div>
              <div className="flex justify-end space-x-3 rtl:space-x-reverse pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowEditModal(false)
                    setEditAdvertisement(null)
                    setFormData({
                      title_ar: '',
                      title_en: '',
                      description_ar: '',
                      description_en: '',
                      image: null,
                      link: '',
                      position: 'home_hero',
                      is_active: true,
                      start_date: '',
                      end_date: ''
                    })
                    setImagePreview(null)
                  }}
                  className="px-6 py-2 border-2 border-purple-200 dark:border-purple-500 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors"
                >
                  {t('common.cancel')}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:shadow-lg transition-all transform hover:scale-105"
                >
                  {t('common.save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Advertisements
