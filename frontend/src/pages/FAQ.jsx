import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react'

const FAQ = () => {
  const { t } = useTranslation()
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      id: 1,
      question: t('faq.q1'),
      answer: t('faq.a1'),
    },
    {
      id: 2,
      question: t('faq.q2'),
      answer: t('faq.a2'),
    },
    {
      id: 3,
      question: t('faq.q3'),
      answer: t('faq.a3'),
    },
    {
      id: 4,
      question: t('faq.q4'),
      answer: t('faq.a4'),
    },
    {
      id: 5,
      question: t('faq.q5'),
      answer: t('faq.a5'),
    },
    {
      id: 6,
      question: t('faq.q6'),
      answer: t('faq.a6'),
    },
    {
      id: 7,
      question: t('faq.q7'),
      answer: t('faq.a7'),
    },
    {
      id: 8,
      question: t('faq.q8'),
      answer: t('faq.a8'),
    },
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-primary-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('faq.title')}</h1>
          <p className="text-xl text-primary-100">{t('faq.subtitle')}</p>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* FAQ Items */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={faq.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <HelpCircle className="w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0" />
                    <span className="text-lg font-medium text-gray-900 dark:text-white">{faq.question}</span>
                  </div>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                  )}
                </button>
                {openIndex === index && (
                  <div className="px-6 py-4 border-t dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
                    <p className="text-gray-600 dark:text-gray-300">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Contact Section */}
          <div className="mt-12 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t('faq.stillHaveQuestions')}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">{t('faq.contactUsText')}</p>
            <button className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
              {t('faq.contactSupport')}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FAQ
