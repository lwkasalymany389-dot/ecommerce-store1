import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Home, ArrowLeft, Search } from 'lucide-react'

const NotFound = () => {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <div className="text-center max-w-md">
        {/* 404 Illustration */}
        <div className="mb-8">
          <div className="text-9xl font-bold text-primary-200 dark:text-primary-900">
            404
          </div>
          <div className="relative -mt-16">
            <div className="w-32 h-32 bg-primary-600 rounded-full mx-auto flex items-center justify-center">
              <Search className="w-16 h-16 text-white" />
            </div>
          </div>
        </div>

        {/* Content */}
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          {t('errors.404')}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          {t('errors.pageNotFound')}
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center space-x-2 rtl:space-x-reverse px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
          >
            <Home className="w-5 h-5" />
            <span>{t('errors.goHome')}</span>
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center space-x-2 rtl:space-x-reverse px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 rtl:rotate-180" />
            <span>{t('common.goBack') || 'Go Back'}</span>
          </button>
        </div>

        {/* Help Links */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            {t('common.needHelp') || 'Need help? Try these:'}
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link to="/products" className="text-primary-600 hover:text-primary-700">
              {t('navigation.products')}
            </Link>
            <Link to="/categories" className="text-primary-600 hover:text-primary-700">
              {t('navigation.categories')}
            </Link>
            <Link to="/contact" className="text-primary-600 hover:text-primary-700">
              {t('common.contact')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFound
