import React, { useState } from 'react'
import SignupForm from '../components/auth/SignupForm'
import OTPVerification from '../components/auth/OTPVerification'
import { useLanguage } from '../context/LanguageContext'

const Signup = ({ onLogin, setCurrentPage }) => {
  const { language, setLanguage } = useLanguage()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleSignup = (data) => {
    setFormData(data)
    setStep(2)
  }

  const handleOTPVerification = (otp) => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      onLogin({
        id: 1,
        name: formData.name,
        email: formData.email,
        mobile: formData.mobile
      })
      setIsLoading(false)
    }, 1500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 px-4 py-8">
      <div className="absolute top-4 right-4">
        <button
          onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
          className="px-4 py-2 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 flex items-center gap-2"
        >
          <span className="text-2xl">{language === 'en' ? '🇮🇳' : '🇬🇧'}</span>
          <span className="font-medium">{language === 'en' ? 'हिंदी' : 'English'}</span>
        </button>
      </div>
      
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
            <h1 className="text-3xl font-bold mb-2">Create Your Account</h1>
            <p className="text-blue-100">Join thousands of skilled workers finding opportunities</p>
            
            <div className="flex items-center mt-6 space-x-2">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full ${step >= 1 ? 'bg-white text-blue-600' : 'bg-blue-500 text-white'}`}>
                <span className="text-sm font-bold">1</span>
              </div>
              <div className={`flex-1 h-1 ${step >= 2 ? 'bg-white' : 'bg-blue-500'}`}></div>
              <div className={`flex items-center justify-center w-8 h-8 rounded-full ${step >= 2 ? 'bg-white text-blue-600' : 'bg-blue-500 text-white'}`}>
                <span className="text-sm font-bold">2</span>
              </div>
            </div>
          </div>
          
          {step === 1 ? (
            <SignupForm 
              onSignup={handleSignup}
              onLoginClick={() => setCurrentPage('login')}
            />
          ) : (
            <OTPVerification
              mobile={formData?.mobile}
              onVerify={handleOTPVerification}
              isLoading={isLoading}
              onBack={() => setStep(1)}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default Signup