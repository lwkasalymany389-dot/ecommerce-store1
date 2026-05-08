import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Plus, Edit, Trash2, Tag, X } from 'lucide-react'

const Coupons = () => {
  const { t } = useTranslation()
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [coupons, setCoupons] = useState([])
  const [formData, setFormData] = useState({
    code: '',
    name_ar: '',
    name_en: '',
    description_ar: '',
    description_en: '',
    type: 'fixed',
    value: '',
    minimum_amount: '',
    maximum_discount: '',
    usage_limit: '',
    user_usage_limit: '',
    starts_at: '',
    expires_at: '',
    free_shipping: false,
    category_ids: [],
    product_ids: [],
    exclude_category_ids: [],
    exclude_product_ids: [],
    first_order_only: false,
    minimum_quantity: 1,
    is_active: true
  })
  const [editCoupon, setEditCoupon] = useState(null)

  useEffect(() => {
    fetchCoupons()
  }, [])

  const fetchCoupons = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost/ecommerce-store1/backend/public/api/v1/admin/coupons', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      const data = await response.json()
      console.log('Coupons data:', data)
      if (data.success) {
        setCoupons(data.data.coupons)
      } else {
        alert(data.message || t('admin.errorFetchingCoupons'))
      }
    } catch (error) {
      console.error('Error fetching coupons:', error)
      alert(t('admin.errorFetchingCoupons'))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost/ecommerce-store1/backend/public/api/v1/admin/coupons', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      })
      
      const data = await response.json()
      console.log('Add coupon response:', data)
      
      if (data.success) {
        setShowAddModal(false)
        setFormData({
          code: '',
          name_ar: '',
          name_en: '',
          description_ar: '',
          description_en: '',
          type: 'fixed',
          value: '',
          minimum_amount: '',
          maximum_discount: '',
          usage_limit: '',
          user_usage_limit: '',
          starts_at: '',
          expires_at: '',
          free_shipping: false,
          category_ids: [],
          product_ids: [],
          exclude_category_ids: [],
          exclude_product_ids: [],
          first_order_only: false,
          minimum_quantity: 1,
          is_active: true
        })
        fetchCoupons()
        alert(t('admin.couponAdded') || 'Coupon added successfully')
      } else {
        alert(data.message || t('admin.errorAddingCoupon'))
      }
    } catch (error) {
      console.error('Error adding coupon:', error)
      alert(t('admin.errorAddingCoupon') || 'Error adding coupon')
    }
  }

  const handleEdit = (coupon) => {
    setEditCoupon(coupon)
    setFormData({
      code: coupon.code,
      name_ar: coupon.name_ar || '',
      name_en: coupon.name_en || '',
      description_ar: coupon.description_ar || '',
      description_en: coupon.description_en || '',
      type: coupon.type,
      value: coupon.value,
      minimum_amount: coupon.minimum_amount || '',
      maximum_discount: coupon.maximum_discount || '',
      usage_limit: coupon.usage_limit || '',
      user_usage_limit: coupon.user_usage_limit || '',
      starts_at: coupon.starts_at || '',
      expires_at: coupon.expires_at || '',
      free_shipping: coupon.free_shipping || false,
      category_ids: coupon.category_ids || [],
      product_ids: coupon.product_ids || [],
      exclude_category_ids: coupon.exclude_category_ids || [],
      exclude_product_ids: coupon.exclude_product_ids || [],
      first_order_only: coupon.first_order_only || false,
      minimum_quantity: coupon.minimum_quantity || 1,
      is_active: coupon.is_active !== undefined ? coupon.is_active : true
    })
    setShowEditModal(true)
  }

  const handleUpdate = async (e) => {
    e.preventDefault()
    
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`http://localhost/ecommerce-store1/backend/public/api/v1/admin/coupons/${editCoupon.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      })
      
      const data = await response.json()
      console.log('Update coupon response:', data)
      
      if (data.success) {
        setShowEditModal(false)
        setEditCoupon(null)
        setFormData({
          code: '',
          name_ar: '',
          name_en: '',
          description_ar: '',
          description_en: '',
          type: 'fixed',
          value: '',
          minimum_amount: '',
          maximum_discount: '',
          usage_limit: '',
          user_usage_limit: '',
          starts_at: '',
          expires_at: '',
          free_shipping: false,
          category_ids: [],
          product_ids: [],
          exclude_category_ids: [],
          exclude_product_ids: [],
          first_order_only: false,
          minimum_quantity: 1,
          is_active: true
        })
        fetchCoupons()
        alert(t('admin.couponUpdated') || 'Coupon updated successfully')
      } else {
        alert(data.message || t('admin.errorUpdatingCoupon'))
      }
    } catch (error) {
      console.error('Error updating coupon:', error)
      alert(t('admin.errorUpdatingCoupon') || 'Error updating coupon')
    }
  }

  const handleDelete = async (couponId) => {
    if (!confirm(t('admin.confirmDeleteCoupon') || 'Are you sure you want to delete this coupon?')) return
    
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`http://localhost/ecommerce-store1/backend/public/api/v1/admin/coupons/${couponId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      
      const data = await response.json()
      console.log('Delete coupon response:', data)
      
      if (data.success) {
        fetchCoupons()
        alert(t('admin.couponDeleted') || 'Coupon deleted successfully')
      } else {
        alert(data.message || t('admin.errorDeletingCoupon'))
      }
    } catch (error) {
      console.error('Error deleting coupon:', error)
      alert(t('admin.errorDeletingCoupon') || 'Error deleting coupon')
    }
  }

  const getStatusColor = (isActive) => {
    return isActive 
      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          {t('admin.coupons')}
        </h1>
        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center space-x-2 rtl:space-x-reverse px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
        >
          <Plus className="w-5 h-5" />
          <span>{t('admin.addCoupon')}</span>
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-right rtl:text-right ltr:text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  {t('coupons.code')}
                </th>
                <th className="px-6 py-3 text-right rtl:text-right ltr:text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  {t('coupons.name')}
                </th>
                <th className="px-6 py-3 text-right rtl:text-right ltr:text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  {t('coupons.type')}
                </th>
                <th className="px-6 py-3 text-right rtl:text-right ltr:text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  {t('coupons.value')}
                </th>
                <th className="px-6 py-3 text-right rtl:text-right ltr:text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  {t('coupons.uses')}
                </th>
                <th className="px-6 py-3 text-right rtl:text-right ltr:text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  {t('coupons.expires')}
                </th>
                <th className="px-6 py-3 text-right rtl:text-right ltr:text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  {t('coupons.status')}
                </th>
                <th className="px-6 py-3 text-right rtl:text-right ltr:text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  {t('common.actions')}
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {coupons.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                    <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Tag className="w-8 h-8 text-gray-400" />
                    </div>
                    <p>{t('admin.noCouponsYet') || 'No coupons yet'}</p>
                  </td>
                </tr>
              ) : (
                coupons.map((coupon) => (
                  <tr key={coupon.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {coupon.code}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 dark:text-white">
                        {coupon.name_ar || coupon.name_en || '-'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 dark:text-white capitalize">
                        {t(`coupons.${coupon.type}`) || coupon.type}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {coupon.type === 'fixed' ? `$${coupon.value}` : `${coupon.value}%`}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 dark:text-white">
                        {coupon.usage_count || 0} / {coupon.usage_limit || '∞'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 dark:text-white">
                        {coupon.expires_at ? new Date(coupon.expires_at).toLocaleDateString() : t('coupons.never')}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(coupon.is_active)}`}>
                        {coupon.is_active ? t('coupons.active') : t('coupons.inactive')}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <button
                          onClick={() => handleEdit(coupon)}
                          className="text-primary-600 hover:text-primary-900 dark:text-primary-400 dark:hover:text-primary-300"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(coupon.id)}
                          className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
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

      {/* Add Coupon Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg w-full max-w-lg mx-4">
            <div className="flex items-center justify-between p-6 border-b dark:border-gray-700">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {t('admin.addCoupon')}
              </h2>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 max-h-[80vh] overflow-y-auto">
              <div className="space-y-6">
                {/* Basic Information Section */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                    <Tag className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-primary-600" />
                    {t('common.basicInfo')}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.code')} *
                      </label>
                      <input
                        type="text"
                        value={formData.code}
                        onChange={(e) => setFormData({...formData, code: e.target.value.toUpperCase()})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white uppercase font-mono text-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all"
                        required
                        placeholder="SAVE20"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.nameAr')}
                      </label>
                      <input
                        type="text"
                        value={formData.name_ar}
                        onChange={(e) => setFormData({...formData, name_ar: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all"
                        placeholder="كوبون التوفير"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.nameEn')}
                      </label>
                      <input
                        type="text"
                        value={formData.name_en}
                        onChange={(e) => setFormData({...formData, name_en: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all"
                        placeholder="Save Coupon"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.descriptionAr')}
                      </label>
                      <textarea
                        value={formData.description_ar}
                        onChange={(e) => setFormData({...formData, description_ar: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all resize-none"
                        rows="2"
                        placeholder="وصف الكوبون بالعربية"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.descriptionEn')}
                      </label>
                      <textarea
                        value={formData.description_en}
                        onChange={(e) => setFormData({...formData, description_en: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all resize-none"
                        rows="2"
                        placeholder="Coupon description in English"
                      />
                    </div>
                  </div>
                </div>

                {/* Discount Configuration Section */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                    <Tag className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-green-600" />
                    {t('coupons.discountConfig')}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.type')} *
                      </label>
                      <select
                        value={formData.type}
                        onChange={(e) => setFormData({...formData, type: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
                      >
                        <option value="fixed">{t('coupons.fixedAmount')}</option>
                        <option value="percentage">{t('coupons.percentage')}</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.value')} *
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={formData.value}
                        onChange={(e) => setFormData({...formData, value: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
                        required
                        placeholder={formData.type === 'percentage' ? '20' : '50'}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.maxDiscount')}
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={formData.maximum_discount}
                        onChange={(e) => setFormData({...formData, maximum_discount: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
                        placeholder="100"
                      />
                    </div>
                  </div>
                </div>

                {/* Order Requirements Section */}
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                    <Tag className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-purple-600" />
                    {t('coupons.orderRequirements')}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.minOrder')}
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={formData.minimum_amount}
                        onChange={(e) => setFormData({...formData, minimum_amount: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                        placeholder="100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.minimumQuantity')}
                      </label>
                      <input
                        type="number"
                        value={formData.minimum_quantity}
                        onChange={(e) => setFormData({...formData, minimum_quantity: parseInt(e.target.value) || 1})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                        placeholder="1"
                      />
                    </div>
                  </div>
                </div>

                {/* Usage Limits Section */}
                <div className="bg-gradient-to-r from-orange-50 to-amber-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                    <Tag className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-orange-600" />
                    {t('coupons.usageLimits')}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.usageLimit')}
                      </label>
                      <input
                        type="number"
                        value={formData.usage_limit}
                        onChange={(e) => setFormData({...formData, usage_limit: parseInt(e.target.value) || ''})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
                        placeholder="100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.userUsageLimit')}
                      </label>
                      <input
                        type="number"
                        value={formData.user_usage_limit}
                        onChange={(e) => setFormData({...formData, user_usage_limit: parseInt(e.target.value) || ''})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
                        placeholder="1"
                      />
                    </div>
                  </div>
                </div>

                {/* Date Settings Section */}
                <div className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                    <Tag className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-cyan-600" />
                    {t('coupons.dateSettings')}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.startsAt')}
                      </label>
                      <input
                        type="datetime-local"
                        value={formData.starts_at}
                        onChange={(e) => setFormData({...formData, starts_at: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.expiresAt')}
                      </label>
                      <input
                        type="datetime-local"
                        value={formData.expires_at}
                        onChange={(e) => setFormData({...formData, expires_at: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Additional Options Section */}
                <div className="bg-gradient-to-r from-gray-50 to-slate-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                    <Tag className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-gray-600" />
                    {t('coupons.additionalOptions')}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center p-3 bg-white dark:bg-gray-800 rounded-lg border-2 border-gray-200 dark:border-gray-600 hover:border-primary-500 transition-all cursor-pointer">
                      <input
                        type="checkbox"
                        id="free_shipping"
                        checked={formData.free_shipping}
                        onChange={(e) => setFormData({...formData, free_shipping: e.target.checked})}
                        className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                      <label htmlFor="free_shipping" className="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer">
                        {t('coupons.freeShipping')}
                      </label>
                    </div>
                    <div className="flex items-center p-3 bg-white dark:bg-gray-800 rounded-lg border-2 border-gray-200 dark:border-gray-600 hover:border-primary-500 transition-all cursor-pointer">
                      <input
                        type="checkbox"
                        id="first_order_only"
                        checked={formData.first_order_only}
                        onChange={(e) => setFormData({...formData, first_order_only: e.target.checked})}
                        className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                      <label htmlFor="first_order_only" className="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer">
                        {t('coupons.firstOrderOnly')}
                      </label>
                    </div>
                    <div className="flex items-center p-3 bg-white dark:bg-gray-800 rounded-lg border-2 border-gray-200 dark:border-gray-600 hover:border-primary-500 transition-all cursor-pointer">
                      <input
                        type="checkbox"
                        id="is_active"
                        checked={formData.is_active}
                        onChange={(e) => setFormData({...formData, is_active: e.target.checked})}
                        className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                      <label htmlFor="is_active" className="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer">
                        {t('coupons.isActive')}
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-3 rtl:space-x-reverse pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  {t('common.cancel')}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  {t('common.save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Coupon Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg w-full max-w-lg mx-4">
            <div className="flex items-center justify-between p-6 border-b dark:border-gray-700">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {t('admin.editCoupon')}
              </h2>
              <button 
                onClick={() => setShowEditModal(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleUpdate} className="p-6 max-h-[80vh] overflow-y-auto">
              <div className="space-y-6">
                {/* Basic Information Section */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                    <Tag className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-primary-600" />
                    {t('common.basicInfo')}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.code')} *
                      </label>
                      <input
                        type="text"
                        value={formData.code}
                        onChange={(e) => setFormData({...formData, code: e.target.value.toUpperCase()})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white uppercase font-mono text-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all"
                        required
                        placeholder="SAVE20"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.nameAr')}
                      </label>
                      <input
                        type="text"
                        value={formData.name_ar}
                        onChange={(e) => setFormData({...formData, name_ar: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all"
                        placeholder="كوبون التوفير"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.nameEn')}
                      </label>
                      <input
                        type="text"
                        value={formData.name_en}
                        onChange={(e) => setFormData({...formData, name_en: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all"
                        placeholder="Save Coupon"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.descriptionAr')}
                      </label>
                      <textarea
                        value={formData.description_ar}
                        onChange={(e) => setFormData({...formData, description_ar: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all resize-none"
                        rows="2"
                        placeholder="وصف الكوبون بالعربية"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.descriptionEn')}
                      </label>
                      <textarea
                        value={formData.description_en}
                        onChange={(e) => setFormData({...formData, description_en: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all resize-none"
                        rows="2"
                        placeholder="Coupon description in English"
                      />
                    </div>
                  </div>
                </div>

                {/* Discount Configuration Section */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                    <Tag className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-green-600" />
                    {t('coupons.discountConfig')}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.type')} *
                      </label>
                      <select
                        value={formData.type}
                        onChange={(e) => setFormData({...formData, type: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
                      >
                        <option value="fixed">{t('coupons.fixedAmount')}</option>
                        <option value="percentage">{t('coupons.percentage')}</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.value')} *
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={formData.value}
                        onChange={(e) => setFormData({...formData, value: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
                        required
                        placeholder={formData.type === 'percentage' ? '20' : '50'}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.maxDiscount')}
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={formData.maximum_discount}
                        onChange={(e) => setFormData({...formData, maximum_discount: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
                        placeholder="100"
                      />
                    </div>
                  </div>
                </div>

                {/* Order Requirements Section */}
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                    <Tag className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-purple-600" />
                    {t('coupons.orderRequirements')}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.minOrder')}
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={formData.minimum_amount}
                        onChange={(e) => setFormData({...formData, minimum_amount: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                        placeholder="100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.minimumQuantity')}
                      </label>
                      <input
                        type="number"
                        value={formData.minimum_quantity}
                        onChange={(e) => setFormData({...formData, minimum_quantity: parseInt(e.target.value) || 1})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                        placeholder="1"
                      />
                    </div>
                  </div>
                </div>

                {/* Usage Limits Section */}
                <div className="bg-gradient-to-r from-orange-50 to-amber-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                    <Tag className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-orange-600" />
                    {t('coupons.usageLimits')}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.usageLimit')}
                      </label>
                      <input
                        type="number"
                        value={formData.usage_limit}
                        onChange={(e) => setFormData({...formData, usage_limit: parseInt(e.target.value) || ''})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
                        placeholder="100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.userUsageLimit')}
                      </label>
                      <input
                        type="number"
                        value={formData.user_usage_limit}
                        onChange={(e) => setFormData({...formData, user_usage_limit: parseInt(e.target.value) || ''})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
                        placeholder="1"
                      />
                    </div>
                  </div>
                </div>

                {/* Date Settings Section */}
                <div className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                    <Tag className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-cyan-600" />
                    {t('coupons.dateSettings')}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.startsAt')}
                      </label>
                      <input
                        type="datetime-local"
                        value={formData.starts_at}
                        onChange={(e) => setFormData({...formData, starts_at: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('coupons.expiresAt')}
                      </label>
                      <input
                        type="datetime-local"
                        value={formData.expires_at}
                        onChange={(e) => setFormData({...formData, expires_at: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Additional Options Section */}
                <div className="bg-gradient-to-r from-gray-50 to-slate-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                    <Tag className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0 text-gray-600" />
                    {t('coupons.additionalOptions')}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center p-3 bg-white dark:bg-gray-800 rounded-lg border-2 border-gray-200 dark:border-gray-600 hover:border-primary-500 transition-all cursor-pointer">
                      <input
                        type="checkbox"
                        id="free_shipping_edit"
                        checked={formData.free_shipping}
                        onChange={(e) => setFormData({...formData, free_shipping: e.target.checked})}
                        className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                      <label htmlFor="free_shipping_edit" className="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer">
                        {t('coupons.freeShipping')}
                      </label>
                    </div>
                    <div className="flex items-center p-3 bg-white dark:bg-gray-800 rounded-lg border-2 border-gray-200 dark:border-gray-600 hover:border-primary-500 transition-all cursor-pointer">
                      <input
                        type="checkbox"
                        id="first_order_only_edit"
                        checked={formData.first_order_only}
                        onChange={(e) => setFormData({...formData, first_order_only: e.target.checked})}
                        className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                      <label htmlFor="first_order_only_edit" className="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer">
                        {t('coupons.firstOrderOnly')}
                      </label>
                    </div>
                    <div className="flex items-center p-3 bg-white dark:bg-gray-800 rounded-lg border-2 border-gray-200 dark:border-gray-600 hover:border-primary-500 transition-all cursor-pointer">
                      <input
                        type="checkbox"
                        id="is_active_edit"
                        checked={formData.is_active}
                        onChange={(e) => setFormData({...formData, is_active: e.target.checked})}
                        className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                      <label htmlFor="is_active_edit" className="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer">
                        {t('coupons.isActive')}
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-3 rtl:space-x-reverse pt-4">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  {t('common.cancel')}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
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

export default Coupons
