import React from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuthStore } from '@store/authStore'
import { useTranslation } from 'react-i18next'

const ProtectedRoute = ({ requireAdmin = false, children }) => {
  const { isAuthenticated, user } = useAuthStore()
  const location = useLocation()
  const { t } = useTranslation()

  // Check if user is authenticated
  if (!isAuthenticated) {
    // Redirect to login page with return URL
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // Check if admin access is required
  if (requireAdmin && user?.role !== 'admin') {
    // Redirect to home if user is not an admin
    return <Navigate to="/" replace />
  }

  // Render children or outlet
  return children || <Outlet />
}

export default ProtectedRoute
