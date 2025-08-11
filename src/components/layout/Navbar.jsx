import React, { useState } from 'react'
import MobileMenu from './MobileMenu'
import { useLanguage } from '../../context/LanguageContext'
import { t } from '../../utils/translations'

const Navbar = ({ currentPage, setCurrentPage, user, logout }) => {
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const { language, setLanguage } = useLanguage()

  const navItems = [
    { id: 'dashboard', label: t('dashboard', language), icon: '🏠' },
    { id: 'jobs', label: t('jobs', language), icon: '💼' },
    { id: 'training', label: t('training', language), icon: '🎓' },
    { id: 'applications', label: t('applications', language), icon: '📋' },
    { id: 'documents', label: t('documents', language), icon: '📄' },
  ]

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 bg-white shadow-lg z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <span className="text-2xl">👷</span>
                <span className="text-xl font-bold text-gray-800">WorkerPortal</span>
              </div>
              
              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center gap-1">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setCurrentPage(item.id)}
                    className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors duration-200 ${
                      currentPage === item.id
                        ? 'bg-blue-100 text-blue-600'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span className="font-medium">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-4">
              {/* Language Toggle */}
              <button
                onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
                className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                <span>{language === 'en' ? '🇮🇳' : '🇬🇧'}</span>
                <span className="text-sm font-medium">{language === 'en' ? 'हि' : 'EN'}</span>
              </button>

              {/* Notifications */}
              <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                <span className="text-xl">🔔</span>
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              {/* Profile Menu */}
              <div className="relative">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                >
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                    {user?.name?.charAt(0) || 'U'}
                  </div>
                  <span className="hidden md:block font-medium text-gray-700">
                    {user?.name?.split(' ')[0] || 'User'}
                  </span>
                  <span className="text-gray-400">▼</span>
                </button>

                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl overflow-hidden">
                    <button
                      onClick={() => {
                        setCurrentPage('profile')
                        setShowProfileMenu(false)
                      }}
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-2"
                    >
                      <span>👤</span>
                      <span>{t('profile', language)}</span>
                    </button>
                    <button
                      onClick={logout}
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-2 text-red-600"
                    >
                      <span>🚪</span>
                      <span>{t('logout', language)}</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <MobileMenu
          navItems={navItems}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          setShowMobileMenu={setShowMobileMenu}
          logout={logout}
        />
      )}
    </>
  )
}

export default Navbar