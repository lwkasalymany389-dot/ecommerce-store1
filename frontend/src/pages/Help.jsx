import React from 'react'
import { useTranslation } from 'react-i18next'
import { HelpCircle, Search, MessageCircle, Phone, Mail } from 'lucide-react'

const Help = () => {
  const { t } = useTranslation()

  const helpTopics = [
    {
      id: 1,
      icon: MessageCircle,
      title: t('help.orders'),
      description: t('help.ordersText'),
    },
    {
      id: 2,
      icon: Phone,
      title: t('help.shipping'),
      description: t('help.shippingText'),
    },
    {
      id: 3,
      icon: Mail,
      title: t('help.payments'),
      description: t('help.paymentsText'),
    },
    {
      id: 4,
      icon: HelpCircle,
      title: t('help.returns'),
      description: t('help.returnsText'),
    },
  ]

  const faqs = [
    {
      id: 1,
      question: t('help.faq1'),
      answer: t('help.faq1Answer'),
    },
    {
      id: 2,
      question: t('help.faq2'),
      answer: t('help.faq2Answer'),
    },
    {
      id: 3,
      question: t('help.faq3'),
      answer: t('help.faq3Answer'),
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-primary-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('help.title')}</h1>
          <p className="text-xl text-primary-100">{t('help.subtitle')}</p>
        </div>
      </div>

      {/* Search Section */}
      <div className="bg-white dark:bg-gray-800 shadow-lg">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 rtl:right-3 rtl:left-auto top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder={t('help.searchPlaceholder')}
                className="w-full pl-10 rtl:pr-10 rtl:pl-4 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Help Topics */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('help.helpTopics')}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {helpTopics.map((topic) => (
                <div key={topic.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mb-4">
                    <topic.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{topic.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{topic.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('help.frequentlyAskedQuestions')}</h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{faq.question}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Support */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">{t('help.contactSupport')}</h2>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{t('help.phone')}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t('help.phoneNumber')}</p>
              </div>
              <div>
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{t('help.email')}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t('help.emailAddress')}</p>
              </div>
              <div>
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{t('help.liveChat')}</h3>
                <p className="text-gray-600 dark:text-gray-300">{t('help.liveChatAvailable')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Help
