import React from 'react'
import { useLanguage } from '../context/LanguageContext'
import { t } from '../utils/translations'
import { dummyWorker, dummyJobs, dummyTrainings } from '../utils/dummyData'

const Dashboard = ({ user }) => {
  const { language } = useLanguage()

  const stats = [
    { label: 'Profile Completion', value: '75%', icon: '👤', color: 'from-blue-500 to-blue-600' },
    { label: 'Jobs Applied', value: '12', icon: '💼', color: 'from-green-500 to-green-600' },
    { label: 'Trainings Completed', value: '3', icon: '🎓', color: 'from-purple-500 to-purple-600' },
    { label: 'Documents Verified', value: '4/6', icon: '📄', color: 'from-orange-500 to-orange-600' },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Welcome Section */}
      <div className="mb-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">
          Welcome back, {user?.name || 'Worker'}! 👋
        </h1>
        <p className="text-blue-100">
          Here's what's happening with your profile today
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className={`bg-gradient-to-r ${stat.color} p-4 rounded-t-xl`}>
              <span className="text-3xl">{stat.icon}</span>
            </div>
            <div className="p-4">
              <p className="text-gray-600 text-sm">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Jobs */}
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800">🔥 Hot Jobs For You</h2>
          <div className="space-y-4">
            {dummyJobs.slice(0, 3).map((job) => (
              <div key={job.id} className="border-l-4 border-blue-500 pl-4 py-2 hover:bg-gray-50 rounded-r-lg transition-colors duration-200">
                <h3 className="font-semibold text-gray-800">{job.title}</h3>
                <p className="text-sm text-gray-600">{job.company} • {job.location}</p>
                <div className="flex items-center gap-4 mt-2">
                  <span className="text-sm font-medium text-green-600">{job.salary}</span>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">{job.openings} openings</span>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200">
            View All Jobs →
          </button>
        </div>

        {/* Upcoming Trainings */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800">📚 Recommended Training</h2>
          <div className="space-y-4">
            {dummyTrainings.slice(0, 2).map((training) => (
              <div key={training.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                <h3 className="font-semibold text-gray-800">{training.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{training.provider}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-3 text-sm">
                    <span className="text-gray-600">📅 {training.duration}</span>
                    <span className="text-gray-600">💻 {training.mode}</span>
                  </div>
                  <span className={`text-sm font-medium ${training.price === 'Free' ? 'text-green-600' : 'text-gray-800'}`}>
                    {training.price}
                  </span>
                </div>
                <div className="mt-3">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${(training.enrolled / training.capacity) * 100}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    {training.enrolled}/{training.capacity} enrolled
                  </p>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-4 w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors duration-200">
            Explore Training Programs →
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-6">
        <h2 className="text-xl font-bold mb-4 text-gray-800">⚡ Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="bg-white p-4 rounded-lg hover:shadow-md transition-shadow duration-200 text-center">
            <span className="text-2xl mb-2 block">📝</span>
            <span className="text-sm font-medium">Update Profile</span>
          </button>
          <button className="bg-white p-4 rounded-lg hover:shadow-md transition-shadow duration-200 text-center">
            <span className="text-2xl mb-2 block">📄</span>
            <span className="text-sm font-medium">Upload Documents</span>
          </button>
          <button className="bg-white p-4 rounded-lg hover:shadow-md transition-shadow duration-200 text-center">
            <span className="text-2xl mb-2 block">🔍</span>
            <span className="text-sm font-medium">Browse Jobs</span>
          </button>
          <button className="bg-white p-4 rounded-lg hover:shadow-md transition-shadow duration-200 text-center">
            <span className="text-2xl mb-2 block">📊</span>
            <span className="text-sm font-medium">View Applications</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
