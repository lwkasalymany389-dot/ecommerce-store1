import React from 'react'
import { useTranslation } from 'react-i18next'
import { Shield, Eye, Lock, Database } from 'lucide-react'

const Privacy = () => {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-primary-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('privacy.title')}</h1>
          <p className="text-xl text-primary-100">{t('privacy.subtitle')}</p>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Introduction */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t('privacy.introduction')}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t('privacy.introductionText')}</p>
            <p className="text-gray-600 dark:text-gray-300">{t('privacy.lastUpdated')}</p>
          </div>

          {/* Information We Collect */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center space-x-2 rtl:space-x-reverse">
              <Database className="w-6 h-6" />
              <span>{t('privacy.informationWeCollect')}</span>
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{t('privacy.personalInfo')}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{t('privacy.personalInfoText')}</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{t('privacy.paymentInfo')}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{t('privacy.paymentInfoText')}</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{t('privacy.browsingInfo')}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{t('privacy.browsingInfoText')}</p>
              </div>
            </div>
          </div>

          {/* How We Use Your Information */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center space-x-2 rtl:space-x-reverse">
              <Eye className="w-6 h-6" />
              <span>{t('privacy.howWeUseInfo')}</span>
            </h2>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li className="flex items-start space-x-2 rtl:space-x-reverse">
                <span className="text-primary-600 dark:text-primary-400">•</span>
                <span>{t('privacy.use1')}</span>
              </li>
              <li className="flex items-start space-x-2 rtl:space-x-reverse">
                <span className="text-primary-600 dark:text-primary-400">•</span>
                <span>{t('privacy.use2')}</span>
              </li>
              <li className="flex items-start space-x-2 rtl:space-x-reverse">
                <span className="text-primary-600 dark:text-primary-400">•</span>
                <span>{t('privacy.use3')}</span>
              </li>
              <li className="flex items-start space-x-2 rtl:space-x-reverse">
                <span className="text-primary-600 dark:text-primary-400">•</span>
                <span>{t('privacy.use4')}</span>
              </li>
            </ul>
          </div>

          {/* Data Security */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center space-x-2 rtl:space-x-reverse">
              <Lock className="w-6 h-6" />
              <span>{t('privacy.dataSecurity')}</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t('privacy.dataSecurityText')}</p>
            <p className="text-gray-600 dark:text-gray-300">{t('privacy.securityMeasures')}</p>
          </div>

          {/* Cookies */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('privacy.cookies')}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t('privacy.cookiesText')}</p>
            <p className="text-gray-600 dark:text-gray-300">{t('privacy.manageCookies')}</p>
          </div>

          {/* Your Rights */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center space-x-2 rtl:space-x-reverse">
              <Shield className="w-6 h-6" />
              <span>{t('privacy.yourRights')}</span>
            </h2>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li className="flex items-start space-x-2 rtl:space-x-reverse">
                <span className="text-primary-600 dark:text-primary-400">•</span>
                <span>{t('privacy.right1')}</span>
              </li>
              <li className="flex items-start space-x-2 rtl:space-x-reverse">
                <span className="text-primary-600 dark:text-primary-400">•</span>
                <span>{t('privacy.right2')}</span>
              </li>
              <li className="flex items-start space-x-2 rtl:space-x-reverse">
                <span className="text-primary-600 dark:text-primary-400">•</span>
                <span>{t('privacy.right3')}</span>
              </li>
              <li className="flex items-start space-x-2 rtl:space-x-reverse">
                <span className="text-primary-600 dark:text-primary-400">•</span>
                <span>{t('privacy.right4')}</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t('privacy.contactUs')}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-2">{t('privacy.contactText')}</p>
            <p className="text-gray-900 dark:text-white font-medium">privacy@ecommerce.com</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Privacy
