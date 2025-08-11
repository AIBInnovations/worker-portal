import React from 'react'
import { useLanguage } from '../../context/LanguageContext'

const LanguageToggle = () => {
  const { language, setLanguage } = useLanguage()

  return (
    <button
      onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
      className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200"
    >
      <span className="text-xl">{language === 'en' ? '🇮🇳' : '🇬🇧'}</span>
      <span className="font-medium">{language === 'en' ? 'हिंदी' : 'English'}</span>
    </button>
  )
}

export default LanguageToggle