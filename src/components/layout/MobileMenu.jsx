import React from 'react'

const MobileMenu = ({ navItems, currentPage, setCurrentPage, setShowMobileMenu, logout }) => {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 md:hidden">
      <div className="absolute right-0 top-0 h-full w-64 bg-white shadow-xl">
        <div className="p-4 border-b">
          <button
            onClick={() => setShowMobileMenu(false)}
            className="absolute right-4 top-4 text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
          <h2 className="text-lg font-semibold">Menu</h2>
        </div>
        
        <div className="p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentPage(item.id)
                setShowMobileMenu(false)
              }}
              className={`w-full px-4 py-3 rounded-lg flex items-center gap-3 transition-colors duration-200 ${
                currentPage === item.id
                  ? 'bg-blue-100 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <span>{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
          
          <div className="pt-4 border-t">
            <button
              onClick={logout}
              className="w-full px-4 py-3 rounded-lg flex items-center gap-3 text-red-600 hover:bg-red-50 transition-colors duration-200"
            >
              <span>🚪</span>
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MobileMenu