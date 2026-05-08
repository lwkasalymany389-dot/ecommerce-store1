import React from 'react'
import { useTranslation } from 'react-i18next'
import { RotateCcw, Clock, Shield, CheckCircle } from 'lucide-react'

const Returns = () => {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-primary-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('returns.title')}</h1>
          <p className="text-xl text-primary-100">{t('returns.subtitle')}</p>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Return Policy */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('returns.returnPolicy')}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t('returns.returnPolicyText')}</p>
            <div className="flex items-center space-x-2 rtl:space-x-reverse text-primary-600 dark:text-primary-400 font-bold mb-6">
              <Clock className="w-5 h-5" />
              <span>{t('returns.returnPeriod')}</span>
            </div>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li className="flex items-start space-x-2 rtl:space-x-reverse">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span>{t('returns.condition1')}</span>
              </li>
              <li className="flex items-start space-x-2 rtl:space-x-reverse">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span>{t('returns.condition2')}</span>
              </li>
              <li className="flex items-start space-x-2 rtl:space-x-reverse">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span>{t('returns.condition3')}</span>
              </li>
            </ul>
          </div>

          {/* Return Process */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('returns.returnProcess')}</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-4 rtl:space-x-reverse">
                <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="font-bold">1</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{t('returns.step1')}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">{t('returns.step1Text')}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 rtl:space-x-reverse">
                <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="font-bold">2</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{t('returns.step2')}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">{t('returns.step2Text')}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 rtl:space-x-reverse">
                <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="font-bold">3</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{t('returns.step3')}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">{t('returns.step3Text')}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 rtl:space-x-reverse">
                <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="font-bold">4</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{t('returns.step4')}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">{t('returns.step4Text')}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Non-Returnable Items */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('returns.nonReturnable')}</h2>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li className="flex items-start space-x-2 rtl:space-x-reverse">
                <RotateCcw className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <span>{t('returns.nonReturnable1')}</span>
              </li>
              <li className="flex items-start space-x-2 rtl:space-x-reverse">
                <RotateCcw className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <span>{t('returns.nonReturnable2')}</span>
              </li>
              <li className="flex items-start space-x-2 rtl:space-x-reverse">
                <RotateCcw className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <span>{t('returns.nonReturnable3')}</span>
              </li>
            </ul>
          </div>

          {/* Refund Policy */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('returns.refundPolicy')}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t('returns.refundPolicyText')}</p>
            <div className="flex items-center space-x-2 rtl:space-x-reverse text-primary-600 dark:text-primary-400 font-bold mb-4">
              <Shield className="w-5 h-5" />
              <span>{t('returns.refundTime')}</span>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm">{t('returns.refundMethod')}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Returns
