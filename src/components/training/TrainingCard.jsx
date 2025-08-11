import React from 'react'
import { formatDate } from '../../utils/helpers'

const TrainingCard = ({ training, onEnroll, onViewDetails }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-800">{training.title}</h3>
          <p className="text-gray-600 mt-1">{training.provider}</p>
        </div>
        {training.certification && (
          <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
            Certificate
          </span>
        )}
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
        <div>
          <span className="text-gray-500">Duration:</span>
          <p className="font-medium">{training.duration}</p>
        </div>
        <div>
          <span className="text-gray-500">Mode:</span>
          <p className="font-medium">{training.mode}</p>
        </div>
        <div>
          <span className="text-gray-500">Start Date:</span>
          <p className="font-medium">{formatDate(training.startDate)}</p>
        </div>
        <div>
          <span className="text-gray-500">Price:</span>
          <p className={`font-medium ${training.price === 'Free' ? 'text-green-600' : ''}`}>
            {training.price}
          </p>
        </div>
      </div>
      
      <div className="mb-4">
        <p className="text-sm text-gray-500 mb-2">Skills you'll learn:</p>
        <div className="flex flex-wrap gap-1">
          {training.skills.map((skill, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
      
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Enrollment</span>
          <span>{training.enrolled}/{training.capacity}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-purple-600 h-2 rounded-full"
            style={{ width: `${(training.enrolled / training.capacity) * 100}%` }}
          ></div>
        </div>
      </div>
      
      <div className="flex gap-2">
        <button
          onClick={() => onViewDetails(training)}
          className="flex-1 px-4 py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50"
        >
          View Details
        </button>
        <button
          onClick={() => onEnroll(training)}
          className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
        >
          Enroll Now
        </button>
      </div>
    </div>
  )
}

export default TrainingCard