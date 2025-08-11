import React from 'react'
import { formatDate, getUrgencyColor } from '../../utils/helpers'

const JobCard = ({ job, onSelect }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-6">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-xl font-semibold text-gray-800">{job.title}</h3>
            {job.urgency === 'high' && (
              <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium">
                Urgent
              </span>
            )}
          </div>
          
          <p className="text-gray-600 mb-3">{job.company}</p>
          
          <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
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
              📅 {job.experience}
            </span>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {job.skills.slice(0, 3).map((skill, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
              >
                {skill}
              </span>
            ))}
            {job.skills.length > 3 && (
              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                +{job.skills.length - 3} more
              </span>
            )}
          </div>
          
          <p className="text-gray-600 line-clamp-2">{job.description}</p>
        </div>
        
        <div className="ml-4 flex flex-col items-end gap-2">
          <div className={`w-2 h-2 rounded-full ${getUrgencyColor(job.urgency)}`}></div>
          <p className="text-sm text-gray-500">{formatDate(job.postedDate)}</p>
          <p className="text-sm font-medium text-blue-600">{job.openings} openings</p>
        </div>
      </div>
      
      <div className="flex justify-between items-center mt-4 pt-4 border-t">
        <button
          onClick={() => onSelect(job)}
          className="text-blue-600 font-medium hover:underline"
        >
          View Details
        </button>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200">
          Apply Now
        </button>
      </div>
    </div>
  )
}

export default JobCard