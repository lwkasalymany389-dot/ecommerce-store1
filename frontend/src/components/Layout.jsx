import React, { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { useThemeStore } from '@store/themeStore'
import Header from './Header'
import Footer from './Footer'

const Layout = () => {
  const { initTheme } = useThemeStore()

  useEffect(() => {
    initTheme()
  }, [initTheme])

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
