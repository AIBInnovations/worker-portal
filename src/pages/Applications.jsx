import React, { useState } from 'react'
import { dummyWorker } from '../utils/dummyData'
import { formatDate, getStatusColor } from '../utils/helpers'

const Applications = ({ user }) => {
  const [applications] = useState(dummyWorker.applications)
  const [filter, setFilter] = useState('all')

  const filteredApplications = applications.filter(app => {
    if (filter === 'all') return true
    return app.status === filter
  })

  const statusCounts = {
    all: applications.length,
    pending: applications.filter(a => a.status === 'pending').length,
    shortlisted: applications.filter(a => a.status === 'shortlisted').length,
    rejected: applications.filter(a => a.status === 'rejected').length,
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl p-8 text-white mb-8">
        <h1 className="text-3xl font-bold mb-2">My Applications</h1>
        <p className="text-green-100">Track your job application status</p>
        
        <div className="grid grid-cols-4 gap-4 mt-6">
          {Object.entries(statusCounts).map(([status, count]) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`p-4 rounded-lg transition-all duration-200 ${
                filter === status 
                  ? 'bg-white text-green-600' 
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              <p className="text-2xl font-bold">{count}</p>
              <p className="text-sm capitalize">{status}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Applications List */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">
              {filteredApplications.length} Application(s)
            </h2>
            <select className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
              <option>Most Recent</option>
              <option>Oldest First</option>
              <option>By Status</option>
            </select>
          </div>

          {filteredApplications.length > 0 ? (
            <div className="space-y-4">
              {filteredApplications.map((application) => (
                <div key={application.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow duration-200">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-800">
                        {application.jobTitle}
                      </h3>
                      <p className="text-gray-600 mt-1">{application.company}</p>
                      <div className="flex items-center gap-4 mt-3">
                        <span className="text-sm text-gray-500">
                          📅 Applied on {formatDate(application.appliedDate)}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(application.status)}`}>
                          {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors duration-200">
                        View Details
                      </button>
                      <button className="px-4 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors duration-200">
                        Withdraw
                      </button>
                    </div>
                  </div>
                  
                  {application.status === 'shortlisted' && (
                    <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
                      <p className="text-green-800 font-medium">
                        🎉 Congratulations! You've been shortlisted for this position.
                      </p>
                      <p className="text-green-700 text-sm mt-1">
                        The employer will contact you soon for the next steps.
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <span className="text-6xl">📭</span>
              <p className="text-gray-600 mt-4">No applications found</p>
              <button className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                Browse Jobs
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Applications