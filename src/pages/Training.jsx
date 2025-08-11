import React, { useState } from 'react'
import TrainingCard from '../components/training/TrainingCard'
import TrainingProgress from '../components/training/TrainingProgress'
import CertificateView from '../components/training/CertificateView'
import { dummyTrainings, dummyWorker } from '../utils/dummyData'

const Training = ({ user }) => {
  const [activeTab, setActiveTab] = useState('available')
  const [selectedTraining, setSelectedTraining] = useState(null)
  const [showCertificate, setShowCertificate] = useState(null)

  const tabs = [
    { id: 'available', label: 'Available Trainings', count: dummyTrainings.length },
    { id: 'enrolled', label: 'My Trainings', count: dummyWorker.trainings.length },
    { id: 'completed', label: 'Completed', count: 1 },
    { id: 'certificates', label: 'Certificates', count: 1 },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white mb-8">
        <h1 className="text-3xl font-bold mb-2">Skill Development Center</h1>
        <p className="text-purple-100">Enhance your skills with our training programs</p>
        
        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-white/20 rounded-lg p-4">
            <p className="text-3xl font-bold">3</p>
            <p className="text-sm text-purple-100">Trainings Completed</p>
          </div>
          <div className="bg-white/20 rounded-lg p-4">
            <p className="text-3xl font-bold">2</p>
            <p className="text-sm text-purple-100">Certificates Earned</p>
          </div>
          <div className="bg-white/20 rounded-lg p-4">
            <p className="text-3xl font-bold">45</p>
            <p className="text-sm text-purple-100">Hours Learned</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-lg mb-6">
        <div className="flex border-b">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 px-6 py-4 font-medium transition-colors duration-200 ${
                activeTab === tab.id
                  ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className="ml-2 px-2 py-0.5 bg-gray-200 text-gray-700 rounded-full text-sm">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'available' && (
          <div className="grid md:grid-cols-2 gap-6">
            {dummyTrainings.map((training) => (
              <TrainingCard 
                key={training.id}
                training={training}
                onEnroll={() => console.log('Enroll in', training.title)}
                onViewDetails={() => setSelectedTraining(training)}
              />
            ))}
          </div>
        )}

        {activeTab === 'enrolled' && (
          <div className="space-y-6">
            {dummyWorker.trainings.map((training) => (
              <TrainingProgress 
                key={training.id}
                training={training}
                onViewCertificate={() => setShowCertificate(training)}
              />
            ))}
          </div>
        )}

        {activeTab === 'completed' && (
          <div className="grid md:grid-cols-2 gap-6">
            {dummyWorker.trainings
              .filter(t => t.status === 'completed')
              .map((training) => (
                <div key={training.id} className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-lg font-semibold mb-2">{training.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-green-600 font-medium">✅ Completed</span>
                    <button 
                      onClick={() => setShowCertificate(training)}
                      className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                    >
                      View Certificate
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}

        {activeTab === 'certificates' && (
          <div className="grid md:grid-cols-2 gap-6">
            {dummyWorker.trainings
              .filter(t => t.certificate)
              .map((training) => (
                <CertificateView 
                  key={training.id}
                  training={training}
                  userName={user?.name}
                />
              ))}
          </div>
        )}
      </div>

      {/* Training Details Modal */}
      {selectedTraining && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-bold">{selectedTraining.title}</h2>
              <button 
                onClick={() => setSelectedTraining(null)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="space-y-4">
              <p className="text-gray-600">{selectedTraining.provider}</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Duration</p>
                  <p className="font-medium">{selectedTraining.duration}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Mode</p>
                  <p className="font-medium">{selectedTraining.mode}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Price</p>
                  <p className="font-medium">{selectedTraining.price}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Certificate</p>
                  <p className="font-medium">{selectedTraining.certification ? 'Yes' : 'No'}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-2">Skills You'll Learn</p>
                <div className="flex flex-wrap gap-2">
                  {selectedTraining.skills.map((skill, index) => (
                    <span key={index} className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <button className="w-full py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium">
                Enroll Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Training