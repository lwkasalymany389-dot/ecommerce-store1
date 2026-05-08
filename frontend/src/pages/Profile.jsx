import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useQuery, useMutation, useQueryClient } from 'react-query'
import { authAPI } from '@services/api'
import { useAuthStore } from '@store/authStore'
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Lock, 
  Save,
  Eye,
  EyeOff,
  Package,
  Heart
} from 'lucide-react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import toast from 'react-hot-toast'

const Profile = () => {
  const { t } = useTranslation()
  const { user, updateUser } = useAuthStore()
  const queryClient = useQueryClient()
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const { data: profileData } = useQuery(
    'profile',
    () => authAPI.getProfile().then(res => res.data.data.user),
    { onSuccess: (data) => updateUser(data) }
  )

  // Profile validation schema
  const profileSchema = yup.object().shape({
    name: yup.string().required(t('validation.required')),
    email: yup.string().email(t('validation.email')).required(t('validation.required')),
    phone: yup.string().optional(),
    address: yup.string().optional(),
    city: yup.string().optional(),
    country: yup.string().optional(),
    postal_code: yup.string().optional(),
  })

  const {
    register: registerProfile,
    handleSubmit: handleProfileSubmit,
    formState: { errors: profileErrors },
  } = useForm({
    resolver: yupResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      address: user?.address || '',
      city: user?.city || '',
      country: user?.country || '',
      postal_code: user?.postal_code || '',
    },
  })

  // Password validation schema
  const passwordSchema = yup.object().shape({
    current_password: yup.string().required(t('validation.required')),
    password: yup.string().min(6, t('auth.passwordMinLength')).required(t('validation.required')),
    password_confirmation: yup
      .string()
      .oneOf([yup.ref('password')], t('auth.passwordMismatch'))
      .required(t('validation.required')),
  })

  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    formState: { errors: passwordErrors },
    reset: resetPassword,
  } = useForm({
    resolver: yupResolver(passwordSchema),
  })

  // Update profile mutation
  const updateProfileMutation = useMutation(
    (data) => authAPI.updateProfile(data),
    {
      onSuccess: (data) => {
        updateUser(data.data.data.user)
        toast.success(t('profile.profileUpdated'))
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || t('common.error'))
      },
    }
  )

  // Change password mutation
  const changePasswordMutation = useMutation(
    (data) => authAPI.changePassword(data),
    {
      onSuccess: () => {
        toast.success(t('profile.passwordChanged'))
        resetPassword()
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || t('common.error'))
      },
    }
  )

  const onProfileSubmit = (data) => {
    updateProfileMutation.mutate(data)
  }

  const onPasswordSubmit = (data) => {
    changePasswordMutation.mutate(data)
  }

  return (
    <div className="container mx-auto px-4 py-6 sm:py-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6 sm:mb-8">
        {t('profile.myProfile')}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Profile Info Card */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-4 sm:mb-6 flex items-center">
              <User className="w-5 h-5 mr-2 rtl:mr-0 rtl:ml-2" />
              {t('profile.personalInfo')}
            </h2>

            <form onSubmit={handleProfileSubmit(onProfileSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('common.name')}
                  </label>
                  <input
                    {...registerProfile('name')}
                    className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                      profileErrors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                    }`}
                  />
                  {profileErrors.name && (
                    <p className="mt-1 text-sm text-red-600">{profileErrors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('auth.email')}
                  </label>
                  <input
                    {...registerProfile('email')}
                    type="email"
                    className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                      profileErrors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                    }`}
                  />
                  {profileErrors.email && (
                    <p className="mt-1 text-sm text-red-600">{profileErrors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('common.phone')}
                  </label>
                  <input
                    {...registerProfile('phone')}
                    type="tel"
                    className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                      profileErrors.phone ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                    }`}
                  />
                  {profileErrors.phone && (
                    <p className="mt-1 text-sm text-red-600">{profileErrors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('common.postalCode')}
                  </label>
                  <input
                    {...registerProfile('postal_code')}
                    className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                      profileErrors.postal_code ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                    }`}
                  />
                  {profileErrors.postal_code && (
                    <p className="mt-1 text-sm text-red-600">{profileErrors.postal_code.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t('common.address')}
                </label>
                <textarea
                  {...registerProfile('address')}
                  rows={3}
                  className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                    profileErrors.address ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                  }`}
                />
                {profileErrors.address && (
                  <p className="mt-1 text-sm text-red-600">{profileErrors.address.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('common.city')}
                  </label>
                  <input
                    {...registerProfile('city')}
                    className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                      profileErrors.city ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                    }`}
                  />
                  {profileErrors.city && (
                    <p className="mt-1 text-sm text-red-600">{profileErrors.city.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('common.country')}
                  </label>
                  <input
                    {...registerProfile('country')}
                    className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                      profileErrors.country ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                    }`}
                  />
                  {profileErrors.country && (
                    <p className="mt-1 text-sm text-red-600">{profileErrors.country.message}</p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={updateProfileMutation.isLoading}
                className="flex items-center space-x-2 rtl:space-x-reverse px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>{t('profile.updateProfile')}</span>
              </button>
            </form>
          </div>

          {/* Change Password */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
              <Lock className="w-5 h-5 mr-2 rtl:mr-0 rtl:ml-2" />
              {t('profile.changePassword')}
            </h2>

            <form onSubmit={handlePasswordSubmit(onPasswordSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t('profile.currentPassword')}
                </label>
                <div className="relative">
                  <input
                    {...registerPassword('current_password')}
                    type={showCurrentPassword ? 'text' : 'password'}
                    className={`w-full px-4 py-2 pr-10 rtl:pr-4 rtl:pl-10 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                      passwordErrors.current_password ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-3 rtl:left-3 rtl:right-auto top-1/2 transform -translate-y-1/2"
                  >
                    {showCurrentPassword ? (
                      <EyeOff className="w-5 h-5 text-gray-400" />
                    ) : (
                      <Eye className="w-5 h-5 text-gray-400" />
                    )}
                  </button>
                </div>
                {passwordErrors.current_password && (
                  <p className="mt-1 text-sm text-red-600">{passwordErrors.current_password.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t('profile.newPassword')}
                </label>
                <div className="relative">
                  <input
                    {...registerPassword('password')}
                    type={showNewPassword ? 'text' : 'password'}
                    className={`w-full px-4 py-2 pr-10 rtl:pr-4 rtl:pl-10 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                      passwordErrors.password ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 rtl:left-3 rtl:right-auto top-1/2 transform -translate-y-1/2"
                  >
                    {showNewPassword ? (
                      <EyeOff className="w-5 h-5 text-gray-400" />
                    ) : (
                      <Eye className="w-5 h-5 text-gray-400" />
                    )}
                  </button>
                </div>
                {passwordErrors.password && (
                  <p className="mt-1 text-sm text-red-600">{passwordErrors.password.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t('profile.confirmNewPassword')}
                </label>
                <div className="relative">
                  <input
                    {...registerPassword('password_confirmation')}
                    type={showConfirmPassword ? 'text' : 'password'}
                    className={`w-full px-4 py-2 pr-10 rtl:pr-4 rtl:pl-10 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                      passwordErrors.password_confirmation ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 rtl:left-3 rtl:right-auto top-1/2 transform -translate-y-1/2"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-5 h-5 text-gray-400" />
                    ) : (
                      <Eye className="w-5 h-5 text-gray-400" />
                    )}
                  </button>
                </div>
                {passwordErrors.password_confirmation && (
                  <p className="mt-1 text-sm text-red-600">{passwordErrors.password_confirmation.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={changePasswordMutation.isLoading}
                className="flex items-center space-x-2 rtl:space-x-reverse px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>{t('profile.changePassword')}</span>
              </button>
            </form>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Account Info */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                  {user?.name?.charAt(0).toUpperCase()}
                </span>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white">{user?.name}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{user?.email}</p>
              <span className="inline-block mt-2 px-3 py-1 text-xs font-medium rounded-full bg-primary-100 text-primary-800 dark:bg-primary-900/20 dark:text-primary-400">
                {user?.role}
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Quick Links</h3>
            <div className="space-y-2">
              <a href="/orders" className="flex items-center text-gray-700 dark:text-gray-300 hover:text-primary-600">
                <Package className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2" />
                {t('orders.orders')}
              </a>
              <a href="/wishlist" className="flex items-center text-gray-700 dark:text-gray-300 hover:text-primary-600">
                <Heart className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2" />
                {t('wishlist.wishlist')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
