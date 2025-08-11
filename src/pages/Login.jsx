import React, { useState } from 'react'
import LoginForm from '../components/auth/LoginForm'
import { useLanguage } from '../context/LanguageContext'
import { t } from '../utils/translations'

const Login = ({ onLogin, setCurrentPage }) => {
  const { language, setLanguage } = useLanguage()
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (credentials) => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      onLogin({
        id: 1,
        name: 'Rajesh Kumar',
        email: credentials.email,
        mobile: '+91 9876543210'
      })
      setIsLoading(false)
    }, 1500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 px-4">
      <div className="absolute top-4 right-4">
        <button
          onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
          className="px-4 py-2 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 flex items-center gap-2"
        >
          <span className="text-2xl">{language === 'en' ? '🇮🇳' : '🇬🇧'}</span>
          <span className="font-medium">{language === 'en' ? 'हिंदी' : 'English'}</span>
        </button>
      </div>
      
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
            <h1 className="text-3xl font-bold mb-2">Welcome Back!</h1>
            <p className="text-blue-100">Login to access your worker portal</p>
          </div>
          
          <LoginForm 
            onLogin={handleLogin} 
            isLoading={isLoading}
            onSignupClick={() => setCurrentPage('signup')}
          />
        </div>
      </div>
    </div>
  )
}

export default Login