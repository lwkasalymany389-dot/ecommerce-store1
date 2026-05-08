import React, { useState } from 'react'
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  Tag,
  Star,
  BarChart3,
  Menu,
  X,
  LogOut,
  ChevronRight,
  Home,
  Settings as SettingsIcon,
  Ticket,
  User as UserIcon,
  Megaphone
} from 'lucide-react'
import { useAuthStore } from '@store/authStore'
import { useThemeStore } from '@store/themeStore'
import toast from 'react-hot-toast'

const AdminLayout = () => {
  const { t } = useTranslation()
  const location = useLocation()
  const navigate = useNavigate()
  const { logout, user } = useAuthStore()
  const { isDark } = useThemeStore()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const handleLogout = () => {
    logout()
    toast.success(t('auth.logoutSuccess'))
    navigate('/')
  }

  const menuItems = [
    {
      section: t('admin.overview') || 'Overview',
      items: [
        { path: '/admin', icon: LayoutDashboard, label: t('admin.dashboard') },
      ]
    },
    {
      section: t('admin.catalog') || 'Catalog',
      items: [
        { path: '/admin/products', icon: Package, label: t('admin.products') },
        { path: '/admin/categories', icon: Tag, label: t('admin.categories') },
        { path: '/admin/advertisements', icon: Megaphone, label: t('admin.advertisements') },
      ]
    },
    {
      section: t('admin.sales') || 'Sales',
      items: [
        { path: '/admin/orders', icon: ShoppingCart, label: t('admin.orders') },
        { path: '/admin/coupons', icon: Ticket, label: t('admin.coupons') },
      ]
    },
    {
      section: t('admin.customers') || 'Customers',
      items: [
        { path: '/admin/users', icon: UserIcon, label: t('admin.users') },
        { path: '/admin/reviews', icon: Star, label: t('admin.reviews') },
      ]
    },
    {
      section: t('admin.analytics') || 'Analytics',
      items: [
        { path: '/admin/reports', icon: BarChart3, label: t('admin.reports') },
      ]
    },
    {
      section: t('admin.system') || 'System',
      items: [
        { path: '/admin/settings', icon: SettingsIcon, label: t('admin.settings') },
      ]
    },
  ]

  const isActive = (path) => {
    if (path === '/admin') {
      return location.pathname === '/admin'
    }
    return location.pathname.startsWith(path)
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 shadow-2xl transform ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 transition-transform duration-300 ease-in-out`}
      >
        {/* Sidebar Header */}
        <div className="h-20 flex items-center justify-between px-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-purple-600 to-indigo-600">
          <Link to="/admin" className="flex items-center space-x-3 rtl:space-x-reverse">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <LayoutDashboard className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">
              {t('admin.adminPanel') || 'Admin Panel'}
            </span>
          </Link>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* User Info */}
        <div className="px-6 py-5 border-b border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50">
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                {user?.name}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                {user?.email}
              </p>
              <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-semibold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-full">
                {t('admin.administrator') || 'Administrator'}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-4">
          {menuItems.map((section) => (
            <div key={section.section}>
              <h3 className="px-3 mb-2 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                {section.section}
              </h3>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon
                  const active = isActive(item.path)

                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsSidebarOpen(false)}
                      className={`flex items-center space-x-3 rtl:space-x-reverse px-4 py-3 rounded-xl transition-all duration-200 group ${
                        active
                          ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg shadow-purple-500/30'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700/50'
                      }`}
                    >
                      <Icon className={`w-5 h-5 ${active ? 'text-white' : 'text-gray-500 dark:text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-400'}`} />
                      <span className={`font-medium ${active ? 'text-white' : ''}`}>{item.label}</span>
                      {active && (
                        <ChevronRight className="w-4 h-4 ml-auto rtl:mr-auto rtl:ml-0 rtl:rotate-180 text-white/80" />
                      )}
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 space-y-2">
          <Link
            to="/"
            className="flex items-center space-x-3 rtl:space-x-reverse px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <Home className="w-5 h-5 text-gray-500 dark:text-gray-400" />
            <span className="font-medium">{t('navigation.home')}</span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 rtl:space-x-reverse px-4 py-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">{t('auth.logout')}</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Header */}
        <header className="h-16 bg-gradient-to-r from-purple-600 to-indigo-600 shadow-lg flex items-center justify-between px-4 lg:hidden">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
          <span className="font-semibold text-white">
            {t('admin.adminPanel') || 'Admin Panel'}
          </span>
          <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">
              {user?.name?.charAt(0).toUpperCase()}
            </span>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
