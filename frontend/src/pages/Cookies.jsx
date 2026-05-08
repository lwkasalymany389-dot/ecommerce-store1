import React from 'react'
import { useTranslation } from 'react-i18next'
import { Cookie, Settings, Shield, Info } from 'lucide-react'

const Cookies = () => {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-primary-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('cookies.title')}</h1>
          <p className="text-xl text-primary-100">{t('cookies.subtitle')}</p>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* What are Cookies */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center space-x-2 rtl:space-x-reverse">
              <Cookie className="w-6 h-6" />
              <span>{t('cookies.whatAreCookies')}</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t('cookies.cookiesText')}</p>
            <p className="text-gray-600 dark:text-gray-300">{t('cookies.cookiesPurpose')}</p>
          </div>

          {/* Types of Cookies */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center space-x-2 rtl:space-x-reverse">
              <Info className="w-6 h-6" />
              <span>{t('cookies.typesOfCookies')}</span>
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{t('cookies.essentialCookies')}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{t('cookies.essentialCookiesText')}</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{t('cookies.performanceCookies')}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{t('cookies.performanceCookiesText')}</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{t('cookies.functionalCookies')}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{t('cookies.functionalCookiesText')}</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{t('cookies.marketingCookies')}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{t('cookies.marketingCookiesText')}</p>
              </div>
            </div>
          </div>

          {/* How We Use Cookies */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center space-x-2 rtl:space-x-reverse">
              <Settings className="w-6 h-6" />
              <span>{t('cookies.howWeUseCookies')}</span>
            </h2>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li className="flex items-start space-x-2 rtl:space-x-reverse">
                <span className="text-primary-600 dark:text-primary-400">•</span>
                <span>{t('cookies.use1')}</span>
              </li>
              <li className="flex items-start space-x-2 rtl:space-x-reverse">
                <span className="text-primary-600 dark:text-primary-400">•</span>
                <span>{t('cookies.use2')}</span>
              </li>
              <li className="flex items-start space-x-2 rtl:space-x-reverse">
                <span className="text-primary-600 dark:text-primary-400">•</span>
                <span>{t('cookies.use3')}</span>
              </li>
              <li className="flex items-start space-x-2 rtl:space-x-reverse">
                <span className="text-primary-600 dark:text-primary-400">•</span>
                <span>{t('cookies.use4')}</span>
              </li>
            </ul>
          </div>

          {/* Managing Cookies */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center space-x-2 rtl:space-x-reverse">
              <Shield className="w-6 h-6" />
              <span>{t('cookies.managingCookies')}</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t('cookies.managingCookiesText')}</p>
            <p className="text-gray-600 dark:text-gray-300">{t('cookies.browserSettings')}</p>
          </div>

          {/* Third-Party Cookies */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t('cookies.thirdPartyCookies')}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t('cookies.thirdPartyCookiesText')}</p>
            <p className="text-gray-600 dark:text-gray-300">{t('cookies.thirdPartyControl')}</p>
          </div>

          {/* Contact */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t('cookies.contactUs')}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-2">{t('cookies.contactText')}</p>
            <p className="text-gray-900 dark:text-white font-medium">privacy@ecommerce.com</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cookies
