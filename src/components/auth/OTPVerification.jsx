import React, { useState, useEffect } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { t } from '../../utils/translations'

const OTPVerification = ({ mobile, onVerify, isLoading, onBack }) => {
  const { language } = useLanguage()
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [timer, setTimer] = useState(30)
  const [canResend, setCanResend] = useState(false)

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1)
      }, 1000)
      return () => clearInterval(interval)
    } else {
      setCanResend(true)
    }
  }, [timer])

  const handleChange = (index, value) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otp]
      newOtp[index] = value
      setOtp(newOtp)
      
      // Auto-focus next input
      if (value && index < 5) {
        document.getElementById(`otp-${index + 1}`).focus()
      }
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`).focus()
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const otpString = otp.join('')
    if (otpString.length === 6) {
      onVerify(otpString)
    }
  }

  const handleResend = () => {
    setTimer(30)
    setCanResend(false)
    // Simulate OTP resend
    console.log('OTP Resent')
  }

  return (
    <div className="p-8">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold mb-2">Verify Your Mobile</h2>
        <p className="text-gray-600">
          We've sent a 6-digit OTP to
        </p>
        <p className="font-semibold text-lg">{mobile}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex justify-center gap-2">
          {otp.map((digit, index) => (
            <input
              key={index}
              id={`otp-${index}`}
              type="text"
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-12 h-12 text-center text-xl font-bold border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              maxLength={1}
            />
          ))}
        </div>

        <div className="text-center">
          {!canResend ? (
            <p className="text-gray-600">
              Resend OTP in <span className="font-bold text-blue-600">{timer}s</span>
            </p>
          ) : (
            <button
              type="button"
              onClick={handleResend}
              className="text-blue-600 font-medium hover:underline"
            >
              Resend OTP
            </button>
          )}
        </div>

        <div className="space-y-3">
          <button
            type="submit"
            disabled={isLoading || otp.join('').length !== 6}
            className={`w-full py-3 rounded-lg font-medium transition-colors duration-200 ${
              isLoading || otp.join('').length !== 6
                ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isLoading ? t('loading', language) : 'Verify OTP'}
          </button>

          <button
            type="button"
            onClick={onBack}
            className="w-full py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200"
          >
            {t('back', language)}
          </button>
        </div>
      </form>
    </div>
  )
}

export default OTPVerification