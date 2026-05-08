import React from 'react'
import { useTranslation } from 'react-i18next'
import { Newspaper, Calendar, ExternalLink } from 'lucide-react'

const Press = () => {
  const { t } = useTranslation()

  const articles = [
    {
      id: 1,
      title: t('press.article1Title'),
      publication: t('press.publication1'),
      date: t('press.date1'),
      excerpt: t('press.article1Excerpt'),
      link: '#',
    },
    {
      id: 2,
      title: t('press.article2Title'),
      publication: t('press.publication2'),
      date: t('press.date2'),
      excerpt: t('press.article2Excerpt'),
      link: '#',
    },
    {
      id: 3,
      title: t('press.article3Title'),
      publication: t('press.publication3'),
      date: t('press.date3'),
      excerpt: t('press.article3Excerpt'),
      link: '#',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-primary-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('press.title')}</h1>
          <p className="text-xl text-primary-100">{t('press.subtitle')}</p>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Press Contact */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t('press.pressInquiries')}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{t('press.pressInquiriesText')}</p>
            <p className="text-gray-900 dark:text-white font-medium">press@ecommerce.com</p>
          </div>

          {/* Recent Articles */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('press.recentArticles')}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
                <div key={article.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-center space-x-2 rtl:space-x-reverse text-sm text-gray-500 dark:text-gray-400 mb-3">
                    <Newspaper className="w-4 h-4" />
                    <span>{article.publication}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{article.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">{article.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 rtl:space-x-reverse text-xs text-gray-400">
                      <Calendar className="w-4 h-4" />
                      <span>{article.date}</span>
                    </div>
                    <a
                      href={article.link}
                      className="flex items-center space-x-1 rtl:space-x-reverse text-sm text-primary-600 dark:text-primary-400 hover:underline"
                    >
                      <span>{t('press.readMore')}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Media Kit */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('press.mediaKit')}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">{t('press.mediaKitText')}</p>
            <div className="grid md:grid-cols-3 gap-4">
              <button className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white transition-colors">
                {t('press.downloadLogo')}
              </button>
              <button className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white transition-colors">
                {t('press.downloadBrandGuidelines')}
              </button>
              <button className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white transition-colors">
                {t('press.downloadImages')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Press
