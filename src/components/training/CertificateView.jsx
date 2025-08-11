import React from 'react'
import { formatDate } from '../../utils/helpers'

const CertificateView = ({ training, userName }) => {
  return (
    <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg shadow-lg p-8 border-2 border-purple-200">
      <div className="text-center">
        <div className="text-4xl mb-4">🏆</div>
        <h2 className="text-2xl font-bold text-purple-800 mb-2">Certificate of Completion</h2>
        <p className="text-gray-600 mb-6">This is to certify that</p>
        
        <h3 className="text-3xl font-bold text-gray-800 mb-6">{userName}</h3>
        
        <p className="text-gray-600 mb-2">has successfully completed the training program</p>
        
        <h4 className="text-xl font-semibold text-purple-800 mb-6">{training.name}</h4>
        
        <div className="flex justify-center gap-8 text-sm text-gray-600 mb-6">
          <div>
            <p className="font-medium">Date of Completion</p>
            <p>{formatDate(new Date().toISOString())}</p>
          </div>
          <div>
            <p className="font-medium">Certificate ID</p>
            <p>CERT-{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
          </div>
        </div>
        
        <div className="flex justify-center gap-4">
          <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
            Download PDF
          </button>
          <button className="px-4 py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50">
            Share
          </button>
        </div>
      </div>
    </div>
  )
}

export default CertificateView