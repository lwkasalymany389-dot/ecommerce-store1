import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { 
  Ticket, 
  Calendar, 
  Percent, 
  DollarSign,
  CheckCircle,
  Clock,
  X
} from 'lucide-react'

const Coupons = () => {
  const { t, i18n } = useTranslation()
  const [coupons, setCoupons] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedCoupon, setSelectedCoupon] = useState(null)

  useEffect(() => {
    fetchCoupons()
  }, [])

  const fetchCoupons = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/coupons/public')
      const data = await response.json()
      
      if (data.success) {
        setCoupons(data.data.coupons)
      } else {
        setError(data.message || t('coupons.errorFetching'))
      }
    } catch (error) {
      console.error('Error fetching coupons:', error)
      setError(t('coupons.errorFetching'))
    } finally {
      setLoading(false)
    }
  }

  const copyCode = (code) => {
    navigator.clipboard.writeText(code)
    alert(t('coupons.codeCopied'))
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <X className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('coupons.title')}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {t('coupons.description')}
          </p>
        </div>

        {/* Coupons Grid */}
        {coupons.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coupons.map((coupon) => (
              <div
                key={coupon.id}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow border-2 border-dashed border-primary-300 dark:border-primary-600"
              >
                {/* Coupon Header */}
                <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Ticket className="w-8 h-8" />
                    {coupon.is_active ? (
                      <span className="bg-green-500 text-white text-xs px-3 py-1 rounded-full flex items-center space-x-1 rtl:space-x-reverse">
                        <CheckCircle className="w-3 h-3" />
                        <span>{t('coupons.active')}</span>
                      </span>
                    ) : (
                      <span className="bg-gray-500 text-white text-xs px-3 py-1 rounded-full flex items-center space-x-1 rtl:space-x-reverse">
                        <Clock className="w-3 h-3" />
                        <span>{t('coupons.inactive')}</span>
                      </span>
                    )}
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold mb-2 tracking-wider">
                      {coupon.code}
                    </p>
                    <p className="text-sm opacity-90">
                      {coupon.type === 'percentage' ? (
                        <span className="flex items-center justify-center space-x-1 rtl:space-x-reverse">
                          <Percent className="w-4 h-4" />
                          <span>{coupon.value}% {t('coupons.off')}</span>
                        </span>
                      ) : (
                        <span className="flex items-center justify-center space-x-1 rtl:space-x-reverse">
                          <DollarSign className="w-4 h-4" />
                          <span>{coupon.value} {t('coupons.off')}</span>
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                {/* Coupon Body */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {coupon[`name_${i18n.language}`] || coupon.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {coupon[`description_${i18n.language}`] || coupon.description}
                  </p>

                  {/* Coupon Details */}
                  <div className="space-y-2 mb-4">
                    {coupon.minimum_amount && (
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <span className="font-medium ml-2 rtl:mr-2 rtl:ml-0">{t('coupons.minimumAmount')}:</span>
                        <span>{coupon.minimum_amount}</span>
                      </div>
                    )}
                    {coupon.start_date && (
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <Calendar className="w-4 h-4 ml-2 rtl:mr-2 rtl:ml-0" />
                        <span className="font-medium ml-2 rtl:mr-2 rtl:ml-0">{t('coupons.validFrom')}:</span>
                        <span>{new Date(coupon.start_date).toLocaleDateString()}</span>
                      </div>
                    )}
                    {coupon.end_date && (
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <Calendar className="w-4 h-4 ml-2 rtl:mr-2 rtl:ml-0" />
                        <span className="font-medium ml-2 rtl:mr-2 rtl:ml-0">{t('coupons.validUntil')}:</span>
                        <span>{new Date(coupon.end_date).toLocaleDateString()}</span>
                      </div>
                    )}
                  </div>

                  {/* Copy Button */}
                  <button
                    onClick={() => copyCode(coupon.code)}
                    disabled={!coupon.is_active}
                    className={`w-full py-3 px-4 rounded-lg font-medium transition-all ${
                      coupon.is_active
                        ? 'bg-primary-600 hover:bg-primary-700 text-white'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {t('coupons.copyCode')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Ticket className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              {t('coupons.noCoupons')}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Coupons
