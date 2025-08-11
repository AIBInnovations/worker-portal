import React, { useState } from 'react'
import DocumentUpload from '../components/profile/DocumentUpload'
import { dummyWorker } from '../utils/dummyData'
import { formatDate, getStatusColor } from '../utils/helpers'

const Documents = ({ user }) => {
  const [documents, setDocuments] = useState(dummyWorker.documents)
  const [showUploadModal, setShowUploadModal] = useState(false)

  const requiredDocuments = [
    { type: 'Aadhaar Card', required: true, icon: '🆔' },
    { type: 'PAN Card', required: false, icon: '💳' },
    { type: 'Education Certificate', required: true, icon: '🎓' },
    { type: 'Experience Certificate', required: false, icon: '📋' },
    { type: 'Police Verification', required: false, icon: '👮' },
    { type: 'Medical Certificate', required: false, icon: '🏥' },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl p-8 text-white mb-8">
        <h1 className="text-3xl font-bold mb-2">Document Center</h1>
        <p className="text-orange-100">Manage and verify your documents</p>
        
        <div className="flex items-center justify-between mt-6">
          <div className="flex gap-4">
            <div className="bg-white/20 rounded-lg p-4">
              <p className="text-3xl font-bold">{documents.length}/6</p>
              <p className="text-sm text-orange-100">Documents Uploaded</p>
            </div>
            <div className="bg-white/20 rounded-lg p-4">
              <p className="text-3xl font-bold">
                {documents.filter(d => d.status === 'verified').length}
              </p>
              <p className="text-sm text-orange-100">Verified</p>
            </div>
          </div>
          <button
            onClick={() => setShowUploadModal(true)}
            className="px-6 py-3 bg-white text-orange-600 font-medium rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            + Upload Document
          </button>
        </div>
      </div>

      {/* Documents Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {requiredDocuments.map((docType, index) => {
          const uploaded = documents.find(d => d.name === docType.type)
          
          return (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{docType.icon}</span>
                  <div>
                    <h3 className="font-semibold text-gray-800">{docType.type}</h3>
                    {docType.required && (
                      <span className="text-xs text-red-600">Required</span>
                    )}
                  </div>
                </div>
              </div>
              
              {uploaded ? (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(uploaded.status)}`}>
                      {uploaded.status.charAt(0).toUpperCase() + uploaded.status.slice(1)}
                    </span>
                    <span className="text-sm text-gray-500">
                      {formatDate(uploaded.uploadDate)}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 text-sm">
                      View
                    </button>
                    <button className="flex-1 px-3 py-2 bg-orange-50 text-orange-600 rounded-lg hover:bg-orange-100 text-sm">
                      Replace
                    </button>
                  </div>
                </div>
              ) : (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                  <p className="text-gray-500 text-sm mb-2">Not uploaded</p>
                  <button className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 text-sm">
                    Upload Now
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Upload Document</h2>
              <button 
                onClick={() => setShowUploadModal(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            <DocumentUpload 
              documents={documents}
              onUpdate={(docs) => {
                setDocuments(docs)
                setShowUploadModal(false)
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default Documents