import React, { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useQuery } from 'react-query'

const Advertisements = () => {
  const { t, i18n } = useTranslation()
  const [isVisible, setIsVisible] = React.useState(true)
  const [currentSlide, setCurrentSlide] = React.useState(0)
  const [isPaused, setIsPaused] = React.useState(false)

  // Fetch active advertisements from API
  const { data: advertisementsData, isLoading, error } = useQuery(
    'activeAdvertisements',
    async () => {
      const response = await fetch('http://localhost/ecommerce-store1/backend/public/api/advertisements')
      const data = await response.json()
      return data
    },
    { staleTime: 5 * 60 * 1000 }
  )

  const ads = advertisementsData?.data?.advertisements || []

  // Default ads if no ads from database
  const defaultAds = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200&h=300&fit=crop',
      title: t('ads.electronicsOffer') || 'عروض خاصة على الإلكترونيات',
      subtitle: t('ads.electronicsDiscount') || 'خصم 30% على جميع المنتجات الإلكترونية',
      buttonText: t('common.shopNow') || 'تسوق الآن'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=300&fit=crop',
      title: t('ads.summerCollection') || 'مجموعة الصيف الجديدة',
      subtitle: t('ads.fashionTrends') || 'اكتشف أحدث صيحات الموضة',
      buttonText: t('ads.browseCollection') || 'تصفح المجموعة'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=1200&h=300&fit=crop',
      title: t('ads.freeShipping') || 'شحن مجاني للطلبات',
      subtitle: t('ads.shippingCondition') || 'عند الشراء بأكثر من 100 ريال',
      buttonText: t('ads.learnMore') || 'اعرف المزيد'
    }
  ]

  const displayAds = ads.length > 0 ? ads.map(ad => ({
    id: ad.id,
    image: ad.image_url ? `http://localhost/ecommerce-store1/backend/public/${ad.image_url}` : 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200&h=300&fit=crop',
    title: i18n.language === 'ar' ? (ad.title_ar || ad.title_en) : (ad.title_en || ad.title_ar),
    subtitle: i18n.language === 'ar' ? (ad.description_ar || ad.description_en) : (ad.description_en || ad.description_ar),
    buttonText: t('common.shopNow') || 'تسوق الآن',
    link: ad.link
  })) : defaultAds

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % displayAds.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + displayAds.length) % displayAds.length)
  }

  // Auto-play slides
  useEffect(() => {
    if (!isPaused && isVisible) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % displayAds.length)
      }, 5000)
      return () => clearInterval(interval)
    }
  }, [isPaused, isVisible, displayAds.length])

  if (!isVisible) return null

  return (
    <div className="relative bg-gray-900">
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
      <button
        onClick={() => setIsVisible(false)}
        className="absolute top-4 right-4 rtl:left-4 rtl:right-auto z-20 bg-white/20 hover:bg-white/30 text-white rounded-full p-2 transition-all hover:scale-110"
      >
        <X className="w-5 h-5" />
      </button>

      <div
        className="relative h-80 md:h-96 lg:h-[500px] overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {displayAds.map((ad, index) => (
          <div
            key={ad.id}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide
                ? 'opacity-100 translate-x-0 scale-100'
                : index < currentSlide
                ? 'opacity-0 -translate-x-full scale-95'
                : 'opacity-0 translate-x-full scale-95'
            }`}
          >
            <img
              src={ad.image}
              alt={ad.title}
              className="w-full h-full object-cover transform transition-transform duration-[2000ms] ease-in-out"
              style={{
                transform: index === currentSlide ? 'scale(1.1)' : 'scale(1)',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent animate-pulse">
              <div className="flex flex-col justify-center h-full px-8 md:px-16 max-w-3xl">
                <h2
                  className={`text-3xl md:text-5xl lg:text-6xl font-extrabold text-white mb-4 transform transition-all duration-800 ease-out drop-shadow-2xl ${
                    index === currentSlide 
                      ? 'translate-y-0 opacity-100 scale-100' 
                      : 'translate-y-8 opacity-0 scale-95'
                  }`}
                  style={{
                    animation: index === currentSlide ? 'fadeInUp 0.8s ease-out 0.2s both' : 'none',
                    textShadow: '0 4px 6px rgba(0, 0, 0, 0.5), 0 10px 20px rgba(0, 0, 0, 0.3)',
                    lineHeight: '1.2'
                  }}
                >
                  {ad.title}
                </h2>
                <p
                  className={`text-xl md:text-2xl lg:text-3xl font-semibold text-white mb-6 transform transition-all duration-800 ease-out drop-shadow-xl ${
                    index === currentSlide 
                      ? 'translate-y-0 opacity-100 scale-100' 
                      : 'translate-y-8 opacity-0 scale-95'
                  }`}
                  style={{
                    animation: index === currentSlide ? 'fadeInUp 0.8s ease-out 0.4s both' : 'none',
                    textShadow: '0 2px 4px rgba(0, 0, 0, 0.5), 0 6px 12px rgba(0, 0, 0, 0.3)',
                    lineHeight: '1.4'
                  }}
                >
                  {ad.subtitle}
                </p>
                {ad.link ? (
                  <a
                    href={ad.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center space-x-2 rtl:space-x-reverse bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-110 hover:shadow-2xl w-fit ${
                      index === currentSlide 
                        ? 'translate-y-0 opacity-100 scale-100' 
                        : 'translate-y-8 opacity-0 scale-95'
                    }`}
                    style={{
                      animation: index === currentSlide ? 'fadeInUp 0.8s ease-out 0.6s both' : 'none'
                    }}
                  >
                    <span>{ad.buttonText}</span>
                    <ChevronRight className="w-5 h-5 rtl:rotate-180 animate-bounce" />
                  </a>
                ) : (
                  <button
                    className={`inline-flex items-center space-x-2 rtl:space-x-reverse bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-110 hover:shadow-2xl w-fit ${
                      index === currentSlide 
                        ? 'translate-y-0 opacity-100 scale-100' 
                        : 'translate-y-8 opacity-0 scale-95'
                    }`}
                    style={{
                      animation: index === currentSlide ? 'fadeInUp 0.8s ease-out 0.6s both' : 'none'
                    }}
                  >
                    <span>{ad.buttonText}</span>
                    <ChevronRight className="w-5 h-5 rtl:rotate-180 animate-bounce" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 rtl:right-4 rtl:left-auto top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white rounded-full p-3 transition-all duration-300 hover:scale-110 hover:shadow-lg z-10"
        >
          <ChevronLeft className="w-6 h-6 rtl:rotate-180" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 rtl:left-4 rtl:right-auto top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white rounded-full p-3 transition-all duration-300 hover:scale-110 hover:shadow-lg z-10"
        >
          <ChevronRight className="w-6 h-6 rtl:rotate-180" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 rtl:space-x-reverse z-10">
          {displayAds.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'bg-white w-6'
                  : 'bg-white/50 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="bg-gradient-to-r from-slate-700 via-indigo-700 to-purple-700 py-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/products"
              className="inline-flex items-center space-x-2 rtl:space-x-reverse px-10 py-4 bg-gradient-to-r from-blue-400 to-indigo-500 text-white font-semibold rounded-full hover:from-blue-500 hover:to-indigo-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
            >
              <span>{t('common.shopNow') || 'تسوق الآن'}</span>
              <ArrowRight className="w-5 h-5 rtl:rotate-180" />
            </Link>
            <Link
              to="/categories"
              className="inline-flex items-center space-x-2 rtl:space-x-reverse px-10 py-4 bg-gradient-to-r from-indigo-400 to-purple-500 text-white font-semibold rounded-full hover:from-indigo-500 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
            >
              <span>{t('common.explore') || 'تصفح الفئات'}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Advertisements
