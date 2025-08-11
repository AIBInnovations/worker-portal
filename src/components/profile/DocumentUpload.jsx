import React, { useState } from 'react'
import { formatDate } from '../../utils/helpers'

const DocumentUpload = ({ documents, onUpdate }) => {
  const [selectedFile, setSelectedFile] = useState(null)
  const [documentType, setDocumentType] = useState('')
  const [uploading, setUploading] = useState(false)

  const handleFileSelect = (e) => {
    const file = e.target.files[0]
    if (file && file.size <= 5 * 1024 * 1024) { // 5MB limit
      setSelectedFile(file)
    } else {
      alert('File size should be less than 5MB')
    }
  }

  const handleUpload = () => {
    if (!selectedFile || !documentType) {
      alert('Please select a file and document type')
      return
    }

    setUploading(true)
    // Simulate upload
    setTimeout(() => {
      const newDocument = {
        id: documents.length + 1,
        name: documentType,
        fileName: selectedFile.name,
        status: 'pending',
        uploadDate: new Date().toISOString().split('T')[0]
      }
      onUpdate([...documents, newDocument])
      setSelectedFile(null)
      setDocumentType('')
      setUploading(false)
    }, 2000)
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Document Type
        </label>
        <select
          value={documentType}
          onChange={(e) => setDocumentType(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Select document type</option>
          <option value="Aadhaar Card">Aadhaar Card</option>
          <option value="PAN Card">PAN Card</option>
          <option value="Education Certificate">Education Certificate</option>
          <option value="Experience Certificate">Experience Certificate</option>
          <option value="Police Verification">Police Verification</option>
          <option value="Medical Certificate">Medical Certificate</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Upload File
        </label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <input
            type="file"
            onChange={handleFileSelect}
            accept=".pdf,.jpg,.jpeg,.png"
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload" className="cursor-pointer">
            <span className="text-4xl">📁</span>
            <p className="mt-2 text-gray-600">
              {selectedFile ? selectedFile.name : 'Click to upload or drag and drop'}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              PDF, JPG, PNG (Max 5MB)
            </p>
          </label>
        </div>
      </div>

      <button
        onClick={handleUpload}
        disabled={uploading || !selectedFile || !documentType}
        className={`w-full py-3 rounded-lg font-medium transition-colors duration-200 ${
          uploading || !selectedFile || !documentType
            ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
            : 'bg-blue-600 text-white hover:bg-blue-700'
        }`}
      >
        {uploading ? 'Uploading...' : 'Upload Document'}
      </button>
    </div>
  )
}

export default DocumentUpload