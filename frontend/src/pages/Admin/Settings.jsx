import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Settings as SettingsIcon, Save, Truck, CreditCard, Globe, Bell, X } from 'lucide-react'

const Settings = () => {
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState('general')
  const [settings, setSettings] = useState({
    general: {
      site_name: '',
      site_description: '',
      contact_email: '',
      contact_phone: '',
      currency: 'USD',
      timezone: 'UTC'
    },
    shipping: {
      free_shipping_threshold: '',
      default_shipping_cost: '',
      processing_time: ''
    },
    payment: {
      stripe_enabled: false,
      stripe_public_key: '',
      paypal_enabled: false,
      paypal_client_id: '',
      cod_enabled: true
    },
    notifications: {
      email_notifications: true,
      sms_notifications: false,
      order_confirmation: true,
      shipping_updates: true
    }
  })

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost/ecommerce-store1/backend/public/api/v1/admin/settings', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      const data = await response.json()
      if (data.success) {
        setSettings(data.data.settings)
      }
    } catch (error) {
      console.error('Error fetching settings:', error)
    }
  }

  const handleSave = async (tab) => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost/ecommerce-store1/backend/public/api/v1/admin/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ [tab]: settings[tab] })
      })
      
      const data = await response.json()
      
      if (data.success) {
        alert(t('admin.settingsSaved') || 'Settings saved successfully')
      } else {
        alert(data.message || t('admin.errorSavingSettings'))
      }
    } catch (error) {
      console.error('Error saving settings:', error)
      alert(t('admin.errorSavingSettings') || 'Error saving settings')
    }
  }

  const tabs = [
    { id: 'general', label: t('settings.general'), icon: Globe },
    { id: 'shipping', label: t('settings.shipping'), icon: Truck },
    { id: 'payment', label: t('settings.payment'), icon: CreditCard },
    { id: 'notifications', label: t('settings.notifications'), icon: Bell },
  ]

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="bg-gradient-to-r from-slate-700 via-indigo-700 to-purple-700 rounded-2xl shadow-xl p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                  {t('admin.settings')}
                </h1>
                <p className="text-white/80 text-sm sm:text-base">
                  {t('admin.settingsDescription') || 'Manage your store settings'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 w-full max-w-4xl">
        <div className="border-b dark:border-gray-700">
          <nav className="flex space-x-8 rtl:space-x-reverse px-6">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 rtl:space-x-reverse py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                    activeTab === tab.id
                      ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </nav>
        </div>

        <div className="p-6">
          {/* General Settings */}
          {activeTab === 'general' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('settings.siteName')}
                </label>
                <input
                  type="text"
                  value={settings.general.site_name}
                  onChange={(e) => setSettings({...settings, general: {...settings.general, site_name: e.target.value}})}
                  className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('settings.siteDescription')}
                </label>
                <textarea
                  value={settings.general.site_description}
                  onChange={(e) => setSettings({...settings, general: {...settings.general, site_description: e.target.value}})}
                  rows={3}
                  className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none transition-all duration-200"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('settings.contactEmail')}
                  </label>
                  <input
                    type="email"
                    value={settings.general.contact_email}
                    onChange={(e) => setSettings({...settings, general: {...settings.general, contact_email: e.target.value}})}
                    className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('settings.contactPhone')}
                  </label>
                  <input
                    type="tel"
                    value={settings.general.contact_phone}
                    onChange={(e) => setSettings({...settings, general: {...settings.general, contact_phone: e.target.value}})}
                    className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('settings.currency')}
                  </label>
                  <select
                    value={settings.general.currency}
                    onChange={(e) => setSettings({...settings, general: {...settings.general, currency: e.target.value}})}
                    className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent appearance-none cursor-pointer hover:border-indigo-400 dark:hover:border-indigo-400 transition-all duration-200"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236366f1' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                      backgroundPosition: 'right 0.5rem center',
                      backgroundRepeat: 'no-repeat',
                      backgroundSize: '1.5em 1.5em',
                      paddingRight: '2.5rem'
                    }}
                  >
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                    <option value="SAR">SAR (ر.س)</option>
                    <option value="AED">AED (د.إ)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('settings.timezone')}
                  </label>
                  <select
                    value={settings.general.timezone}
                    onChange={(e) => setSettings({...settings, general: {...settings.general, timezone: e.target.value}})}
                    className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent appearance-none cursor-pointer hover:border-indigo-400 dark:hover:border-indigo-400 transition-all duration-200"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236366f1' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                      backgroundPosition: 'right 0.5rem center',
                      backgroundRepeat: 'no-repeat',
                      backgroundSize: '1.5em 1.5em',
                      paddingRight: '2.5rem'
                    }}
                  >
                    <option value="UTC">UTC</option>
                    <option value="America/New_York">America/New_York</option>
                    <option value="Europe/London">Europe/London</option>
                    <option value="Asia/Riyadh">Asia/Riyadh</option>
                    <option value="Asia/Dubai">Asia/Dubai</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Shipping Settings */}
          {activeTab === 'shipping' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('settings.freeShippingThreshold')}
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={settings.shipping.free_shipping_threshold}
                  onChange={(e) => setSettings({...settings, shipping: {...settings.shipping, free_shipping_threshold: e.target.value}})}
                  className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                />
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {t('settings.freeShippingThresholdDesc')}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('settings.defaultShippingCost')}
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={settings.shipping.default_shipping_cost}
                  onChange={(e) => setSettings({...settings, shipping: {...settings.shipping, default_shipping_cost: e.target.value}})}
                  className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('settings.processingTime')}
                </label>
                <input
                  type="text"
                  value={settings.shipping.processing_time}
                  onChange={(e) => setSettings({...settings, shipping: {...settings.shipping, processing_time: e.target.value}})}
                  placeholder={t('settings.processingTimePlaceholder')}
                  className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                />
              </div>
            </div>
          )}

          {/* Payment Settings */}
          {activeTab === 'payment' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-gray-50 to-indigo-50 dark:from-gray-700 dark:to-indigo-900/30 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <input
                      type="checkbox"
                      id="stripe_enabled"
                      checked={settings.payment.stripe_enabled}
                      onChange={(e) => setSettings({...settings, payment: {...settings.payment, stripe_enabled: e.target.checked}})}
                      className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500"
                    />
                    <label htmlFor="stripe_enabled" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {t('settings.enableStripe')}
                    </label>
                  </div>
                </div>
                {settings.payment.stripe_enabled && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t('settings.stripePublicKey')}
                    </label>
                    <input
                      type="text"
                      value={settings.payment.stripe_public_key}
                      onChange={(e) => setSettings({...settings, payment: {...settings.payment, stripe_public_key: e.target.value}})}
                      className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>
                )}
              </div>

              <div className="bg-gradient-to-r from-gray-50 to-indigo-50 dark:from-gray-700 dark:to-indigo-900/30 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <input
                      type="checkbox"
                      id="paypal_enabled"
                      checked={settings.payment.paypal_enabled}
                      onChange={(e) => setSettings({...settings, payment: {...settings.payment, paypal_enabled: e.target.checked}})}
                      className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500"
                    />
                    <label htmlFor="paypal_enabled" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {t('settings.enablePaypal')}
                    </label>
                  </div>
                </div>
                {settings.payment.paypal_enabled && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t('settings.paypalClientId')}
                    </label>
                    <input
                      type="text"
                      value={settings.payment.paypal_client_id}
                      onChange={(e) => setSettings({...settings, payment: {...settings.payment, paypal_client_id: e.target.value}})}
                      className="w-full px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>
                )}
              </div>

              <div className="bg-gradient-to-r from-gray-50 to-indigo-50 dark:from-gray-700 dark:to-indigo-900/30 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <input
                      type="checkbox"
                      id="cod_enabled"
                      checked={settings.payment.cod_enabled}
                      onChange={(e) => setSettings({...settings, payment: {...settings.payment, cod_enabled: e.target.checked}})}
                      className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500"
                    />
                    <label htmlFor="cod_enabled" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {t('settings.enableCOD')}
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Notification Settings */}
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between bg-gradient-to-r from-gray-50 to-indigo-50 dark:from-gray-700 dark:to-indigo-900/30 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t('settings.emailNotifications')}
                  </label>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {t('settings.emailNotificationsDesc')}
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.notifications.email_notifications}
                  onChange={(e) => setSettings({...settings, notifications: {...settings.notifications, email_notifications: e.target.checked}})}
                  className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500"
                />
              </div>

              <div className="flex items-center justify-between bg-gradient-to-r from-gray-50 to-indigo-50 dark:from-gray-700 dark:to-indigo-900/30 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t('settings.smsNotifications')}
                  </label>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {t('settings.smsNotificationsDesc')}
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.notifications.sms_notifications}
                  onChange={(e) => setSettings({...settings, notifications: {...settings.notifications, sms_notifications: e.target.checked}})}
                  className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500"
                />
              </div>

              <div className="border-t dark:border-gray-700 pt-4">
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                  {t('settings.notificationTypes')}
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between bg-gradient-to-r from-gray-50 to-indigo-50 dark:from-gray-700 dark:to-indigo-900/30 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
                    <label className="text-sm text-gray-700 dark:text-gray-300">
                      {t('settings.orderConfirmation')}
                    </label>
                    <input
                      type="checkbox"
                      checked={settings.notifications.order_confirmation}
                      onChange={(e) => setSettings({...settings, notifications: {...settings.notifications, order_confirmation: e.target.checked}})}
                      className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500"
                    />
                  </div>
                  <div className="flex items-center justify-between bg-gradient-to-r from-gray-50 to-indigo-50 dark:from-gray-700 dark:to-indigo-900/30 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
                    <label className="text-sm text-gray-700 dark:text-gray-300">
                      {t('settings.shippingUpdates')}
                    </label>
                    <input
                      type="checkbox"
                      checked={settings.notifications.shipping_updates}
                      onChange={(e) => setSettings({...settings, notifications: {...settings.notifications, shipping_updates: e.target.checked}})}
                      className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-end pt-6 border-t dark:border-gray-700">
            <button
              onClick={() => handleSave(activeTab)}
              className="flex items-center space-x-2 rtl:space-x-reverse px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Save className="w-4 h-4" />
              <span>{t('common.save')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings
