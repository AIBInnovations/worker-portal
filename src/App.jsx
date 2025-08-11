import React, { useState, useEffect } from 'react'
import { AuthContext } from './context/AuthContext'
import { LanguageContext } from './context/LanguageContext'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import Jobs from './pages/Jobs'
import Training from './pages/Training'
import Applications from './pages/Applications'
import Documents from './pages/Documents'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  const [language, setLanguage] = useState('en')
  const [currentPage, setCurrentPage] = useState('login')

  useEffect(() => {
    const savedAuth = localStorage.getItem('isAuthenticated')
    const savedUser = localStorage.getItem('user')
    if (savedAuth === 'true' && savedUser) {
      setIsAuthenticated(true)
      setUser(JSON.parse(savedUser))
      setCurrentPage('dashboard')
    }
  }, [])

  const login = (userData) => {
    setIsAuthenticated(true)
    setUser(userData)
    localStorage.setItem('isAuthenticated', 'true')
    localStorage.setItem('user', JSON.stringify(userData))
    setCurrentPage('dashboard')
  }

  const logout = () => {
    setIsAuthenticated(false)
    setUser(null)
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('user')
    setCurrentPage('login')
  }

  const renderPage = () => {
    if (!isAuthenticated) {
      if (currentPage === 'signup') {
        return <Signup onLogin={login} setCurrentPage={setCurrentPage} />
      }
      return <Login onLogin={login} setCurrentPage={setCurrentPage} />
    }

    switch (currentPage) {
      case 'dashboard':
        return <Dashboard user={user} />
      case 'profile':
        return <Profile user={user} setUser={setUser} />
      case 'jobs':
        return <Jobs user={user} />
      case 'training':
        return <Training user={user} />
      case 'applications':
        return <Applications user={user} />
      case 'documents':
        return <Documents user={user} />
      default:
        return <Dashboard user={user} />
    }
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      <LanguageContext.Provider value={{ language, setLanguage }}>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
          {isAuthenticated && (
            <Navbar 
              currentPage={currentPage} 
              setCurrentPage={setCurrentPage} 
              user={user}
              logout={logout}
            />
          )}
          <main className={isAuthenticated ? "pt-16" : ""}>
            {renderPage()}
          </main>
          {isAuthenticated && <Footer />}
        </div>
      </LanguageContext.Provider>
    </AuthContext.Provider>
  )
}

export default App