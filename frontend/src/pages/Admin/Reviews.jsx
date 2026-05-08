import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Search, Filter, Star, CheckCircle, XCircle, Trash2, Eye } from 'lucide-react'

const Reviews = () => {
  const { t } = useTranslation()
  const [reviews, setReviews] = useState([])
  const [filterStatus, setFilterStatus] = useState('')

  useEffect(() => {
    fetchReviews()
  }, [])

  const fetchReviews = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost/ecommerce-store1/backend/public/api/v1/reviews', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      const data = await response.json()
      if (data.success) {
        setReviews(data.data.reviews || [])
      }
    } catch (error) {
      console.error('Error fetching reviews:', error)
    }
  }

  const handleApprove = async (reviewId) => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`http://localhost/ecommerce-store1/backend/public/api/v1/reviews/${reviewId}/approve`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      const data = await response.json()
      if (data.success) {
        fetchReviews()
        alert(t('admin.reviewApproved') || 'Review approved successfully')
      }
    } catch (error) {
      console.error('Error approving review:', error)
    }
  }

  const handleReject = async (reviewId) => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`http://localhost/ecommerce-store1/backend/public/api/v1/reviews/${reviewId}/reject`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      const data = await response.json()
      if (data.success) {
        fetchReviews()
        alert(t('admin.reviewRejected') || 'Review rejected successfully')
      }
    } catch (error) {
      console.error('Error rejecting review:', error)
    }
  }

  const handleDelete = async (reviewId) => {
    if (!confirm(t('admin.confirmDeleteReview') || 'Are you sure you want to delete this review?')) {
      return
    }

    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`http://localhost/ecommerce-store1/backend/public/api/v1/reviews/${reviewId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      const data = await response.json()
      if (data.success) {
        fetchReviews()
        alert(t('admin.reviewDeleted') || 'Review deleted successfully')
      }
    } catch (error) {
      console.error('Error deleting review:', error)
    }
  }

  const filteredReviews = filterStatus 
    ? reviews.filter(review => review.status === filterStatus)
    : reviews

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
      />
    ))
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="bg-gradient-to-r from-slate-700 via-indigo-700 to-purple-700 rounded-2xl shadow-xl p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
              {t('admin.reviews')}
            </h1>
            <p className="text-white/80 text-sm sm:text-base">
              {reviews.length} {t('reviews.totalReviews') || 'Total Reviews'}
            </p>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 mb-6">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 rtl:right-3 rtl:left-auto top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder={t('common.search')}
              className="w-full pl-10 rtl:pr-10 rtl:pl-4 pr-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-3 border-2 border-indigo-200 dark:border-indigo-500 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent appearance-none cursor-pointer hover:border-indigo-400 dark:hover:border-indigo-400 transition-all duration-200"
          >
            <option value="">{t('reviews.allStatus') || 'All Status'}</option>
            <option value="pending">{t('reviews.pending') || 'Pending'}</option>
            <option value="approved">{t('reviews.approved') || 'Approved'}</option>
            <option value="rejected">{t('reviews.rejected') || 'Rejected'}</option>
          </select>
        </div>
      </div>

      {/* Reviews Table */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-indigo-50 dark:from-gray-700 dark:to-indigo-900/30">
              <tr>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('reviews.product')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('reviews.user')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('reviews.rating')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('reviews.comment')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('reviews.status')}
                </th>
                <th className="px-6 py-4 text-right rtl:text-right ltr:text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  {t('common.actions')}
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-100 dark:divide-gray-700">
              {filteredReviews.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-16 text-center text-gray-500 dark:text-gray-400">
                    <div className="w-20 h-20 bg-gradient-to-br from-indigo-100 to-indigo-200 dark:from-indigo-900/30 dark:to-indigo-800/30 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <Star className="w-10 h-10 text-indigo-500" />
                    </div>
                    <p className="text-lg font-semibold">{t('reviews.noReviews') || 'No reviews yet'}</p>
                  </td>
                </tr>
              ) : (
                filteredReviews.map((review) => (
                  <tr key={review.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900 dark:text-white">
                        {review.product?.name || '-'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900 dark:text-white">
                        {review.user?.name || '-'}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                        {review.user?.email || '-'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-1 rtl:space-x-reverse">
                        {renderStars(review.rating)}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 dark:text-white max-w-xs truncate">
                        {review.comment || '-'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                        review.status === 'approved'
                          ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-sm'
                          : review.status === 'pending'
                          ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-sm'
                          : 'bg-gradient-to-r from-red-500 to-rose-500 text-white shadow-sm'
                      }`}>
                        {t(`reviews.${review.status}`) || review.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        {review.status === 'pending' && (
                          <>
                            <button
                              onClick={() => handleApprove(review.id)}
                              className="flex items-center space-x-1 rtl:space-x-reverse px-3 py-2 bg-gradient-to-r from-green-100 to-green-200 dark:from-green-900/30 dark:to-green-800/30 text-green-600 dark:text-green-400 rounded-lg hover:from-green-200 hover:to-green-300 dark:hover:from-green-800/50 dark:hover:to-green-700/50 transition-all duration-200"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleReject(review.id)}
                              className="flex items-center space-x-1 rtl:space-x-reverse px-3 py-2 bg-gradient-to-r from-red-100 to-red-200 dark:from-red-900/30 dark:to-red-800/30 text-red-600 dark:text-red-400 rounded-lg hover:from-red-200 hover:to-red-300 dark:hover:from-red-800/50 dark:hover:to-red-700/50 transition-all duration-200"
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => handleDelete(review.id)}
                          className="flex items-center space-x-1 rtl:space-x-reverse px-3 py-2 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-900/30 dark:to-gray-800/30 text-gray-600 dark:text-gray-400 rounded-lg hover:from-gray-200 hover:to-gray-300 dark:hover:from-gray-800/50 dark:hover:to-gray-700/50 transition-all duration-200"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Reviews
