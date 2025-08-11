import React, { useState } from 'react'
import { formatDate } from '../../utils/helpers'

const JobDetails = ({ job, onBack, user }) => {
  const [applied, setApplied] = useState(false)
  const [showApplicationForm, setShowApplicationForm] = useState(false)

  const handleApply = () => {
    setApplied(true)
    setShowApplicationForm(false)
    // Simulate application submission
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-blue-600 hover:underline mb-4"
      >
        ← Back to Jobs
      </button>
      
      <div className="border-b pb-6 mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{job.title}</h1>
            <p className="text-xl text-gray-600 mb-4">{job.company}</p>
            
            <div className="flex flex-wrap gap-4 text-gray-600">
              <span className="flex items-center gap-1">
                📍 {job.location}
              </span>
              <span className="flex items-center gap-1">
                💰 {job.salary}
              </span>
              <span className="flex items-center gap-1">
                ⏰ {job.type}
              </span>
              <span className="flex items-center gap-1">
                📅 Posted {formatDate(job.postedDate)}
              </span>
            </div>
          </div>
          
          {!applied ? (
            <button
              onClick={() => setShowApplicationForm(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Apply Now
            </button>
          ) : (
            <div className="px-6 py-3 bg-green-100 text-green-800 rounded-lg">
              ✅ Applied
            </div>
          )}
        </div>
      </div>
      
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold mb-3">Job Description</h2>
          <p className="text-gray-600 whitespace-pre-line">{job.description}</p>
        </div>
        
        <div>
          <h2 className="text-xl font-semibold mb-3">Required Skills</h2>
          <div className="flex flex-wrap gap-2">
            {job.skills.map((skill, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-blue-100 text-blue-800rounded-full"
>
{skill}
</span>
))}
</div>
</div>
<div>
      <h2 className="text-xl font-semibold mb-3">Experience Required</h2>
      <p className="text-gray-600">{job.experience}</p>
    </div>
    
    <div>
      <h2 className="text-xl font-semibold mb-3">Number of Openings</h2>
      <p className="text-gray-600">{job.openings} positions available</p>
    </div>
  </div>
  
  {/* Application Form Modal */}
  {showApplicationForm && (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full p-6">
        <h2 className="text-2xl font-bold mb-4">Apply for {job.title}</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Cover Letter
            </label>
            <textarea
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="4"
              placeholder="Tell us why you're a good fit for this role..."
            ></textarea>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Expected Salary
            </label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="₹25,000"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Availability
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Immediate</option>
              <option>Within 15 days</option>
              <option>Within 30 days</option>
              <option>More than 30 days</option>
            </select>
          </div>
          
          <div className="flex gap-2 mt-6">
            <button
              onClick={() => setShowApplicationForm(false)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={handleApply}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Submit Application
            </button>
          </div>
        </div>
      </div>
    </div>
  )}
</div>
)
}
export default JobDetails