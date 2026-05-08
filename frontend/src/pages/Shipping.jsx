import React from 'react'
import { useTranslation } from 'react-i18next'
import { Truck, Clock, Shield, CheckCircle } from 'lucide-react'

const Shipping = () => {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-primary-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('shipping.title')}</h1>
          <p className="text-xl text-primary-100">{t('shipping.subtitle')}</p>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Shipping Options */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('shipping.shippingOptions')}</h2>
            <div className="space-y-4">
              <div className="border-b dark:border-gray-700 pb-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">{t('shipping.standardShipping')}</h3>
                  <span className="text-gray-600 dark:text-gray-300">{t('shipping.standardPrice')}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{t('shipping.standardDeliveryTime')}</p>
              </div>
              <div className="border-b dark:border-gray-700 pb-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">{t('shipping.expressShipping')}</h3>
                  <span className="text-gray-600 dark:text-gray-300">{t('shipping.expressPrice')}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{t('shipping.expressDeliveryTime')}</p>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">{t('shipping.freeShipping')}</h3>
                  <span className="text-primary-600 dark:text-primary-400 font-bold">{t('shipping.free')}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{t('shipping.freeShippingCondition')}</p>
              </div>
            </div>
          </div>

          {/* Shipping Features */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{t('shipping.fastDelivery')}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">{t('shipping.fastDeliveryText')}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{t('shipping.securePackaging')}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">{t('shipping.securePackagingText')}</p>
            </div>
          </div>

          {/* Shipping Process */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('shipping.shippingProcess')}</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-4 rtl:space-x-reverse">
                <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="font-bold">1</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{t('shipping.orderConfirmation')}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">{t('shipping.orderConfirmationText')}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 rtl:space-x-reverse">
                <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="font-bold">2</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{t('shipping.orderProcessing')}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">{t('shipping.orderProcessingText')}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 rtl:space-x-reverse">
                <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="font-bold">3</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{t('shipping.shipment')}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">{t('shipping.shipmentText')}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 rtl:space-x-reverse">
                <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="font-bold">4</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{t('shipping.delivery')}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">{t('shipping.deliveryText')}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tracking */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('shipping.trackOrder')}</h2>
            <div className="flex items-center space-x-4 rtl:space-x-reverse mb-4">
              <Truck className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              <p className="text-gray-600 dark:text-gray-300">{t('shipping.trackOrderText')}</p>
            </div>
            <div className="flex space-x-4 rtl:space-x-reverse">
              <input
                type="text"
                placeholder={t('shipping.orderNumber')}
                className="flex-grow px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              <button className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                {t('shipping.track')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Shipping
