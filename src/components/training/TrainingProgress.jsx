import React from 'react'

const TrainingProgress = ({ training, onViewCertificate }) => {
  const getStatusColor = (status) => {
    if (status === 'completed') return 'text-green-600'
    if (status === 'in-progress') return 'text-blue-600'
    return 'text-gray-600'
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-800">{training.name}</h3>
          <p className={`mt-1 font-medium ${getStatusColor(training.status)}`}>
            {training.status === 'completed' ? '✅ Completed' : '📚 In Progress'}
          </p>
        </div>
        {training.certificate && training.status === 'completed' && (
          <button
            onClick={() => onViewCertificate(training)}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            View Certificate
          </button>
        )}
      </div>
      
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Progress</span>
          <span>{training.progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className={`h-3 rounded-full ${
              training.status === 'completed' ? 'bg-green-600' : 'bg-blue-600'
            }`}
            style={{ width: `${training.progress}%` }}
          ></div>
        </div>
      </div>
      
      {training.status === 'in-progress' && (
        <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Continue Learning →
        </button>
      )}
    </div>
  )
}

export default TrainingProgress