import React from 'react'
import { useTranslation } from 'react-i18next'
import { FileText, ShoppingCart, User, AlertTriangle } from 'lucide-react'

const Terms = () => {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-primary-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('terms.title')}</h1>
          <p className="text-xl text-primary-100">{t('terms.subtitle')}</p>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Introduction */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t('terms.introduction')}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t('terms.introductionText')}</p>
            <p className="text-gray-600 dark:text-gray-300">{t('terms.agreementText')}</p>
          </div>

          {/* Products and Services */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center space-x-2 rtl:space-x-reverse">
              <ShoppingCart className="w-6 h-6" />
              <span>{t('terms.productsAndServices')}</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t('terms.productsText')}</p>
            <p className="text-gray-600 dark:text-gray-300">{t('terms.availabilityText')}</p>
          </div>

          {/* User Account */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center space-x-2 rtl:space-x-reverse">
              <User className="w-6 h-6" />
              <span>{t('terms.userAccount')}</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t('terms.accountText')}</p>
            <p className="text-gray-600 dark:text-gray-300">{t('terms.responsibilityText')}</p>
          </div>

          {/* Pricing and Payment */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('terms.pricingAndPayment')}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t('terms.pricingText')}</p>
            <p className="text-gray-600 dark:text-gray-300">{t('terms.paymentText')}</p>
          </div>

          {/* Shipping and Delivery */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('terms.shippingAndDelivery')}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t('terms.shippingText')}</p>
            <p className="text-gray-600 dark:text-gray-300">{t('terms.deliveryText')}</p>
          </div>

          {/* Returns and Refunds */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('terms.returnsAndRefunds')}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t('terms.returnsText')}</p>
            <p className="text-gray-600 dark:text-gray-300">{t('terms.refundsText')}</p>
          </div>

          {/* Intellectual Property */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center space-x-2 rtl:space-x-reverse">
              <FileText className="w-6 h-6" />
              <span>{t('terms.intellectualProperty')}</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t('terms.intellectualPropertyText')}</p>
            <p className="text-gray-600 dark:text-gray-300">{t('terms.contentText')}</p>
          </div>

          {/* Limitation of Liability */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center space-x-2 rtl:space-x-reverse">
              <AlertTriangle className="w-6 h-6" />
              <span>{t('terms.limitationOfLiability')}</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t('terms.liabilityText')}</p>
            <p className="text-gray-600 dark:text-gray-300">{t('terms.indemnificationText')}</p>
          </div>

          {/* Governing Law */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t('terms.governingLaw')}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-2">{t('terms.governingLawText')}</p>
            <p className="text-gray-600 dark:text-gray-300">{t('terms.disputeResolution')}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Terms
