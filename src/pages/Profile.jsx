import React, { useState } from 'react'
import ProfileCard from '../components/profile/ProfileCard'
import ProfileEdit from '../components/profile/ProfileEdit'
import SkillsManager from '../components/profile/SkillsManager'
import DocumentUpload from '../components/profile/DocumentUpload'
import { dummyWorker } from '../utils/dummyData'

const Profile = ({ user, setUser }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')
  const [profileData, setProfileData] = useState(dummyWorker)

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '👤' },
    { id: 'skills', label: 'Skills & Experience', icon: '💼' },
    { id: 'documents', label: 'Documents', icon: '📄' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ]

  const handleSave = (updatedData) => {
    setProfileData({ ...profileData, ...updatedData })
    setIsEditing(false)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-4xl font-bold text-blue-600">
              {profileData.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <h1 className="text-3xl font-bold">{profileData.name}</h1>
              <p className="text-blue-100 mt-1">{profileData.email}</p>
              <div className="flex items-center gap-4 mt-3">
                <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                  📱 {profileData.mobile}
                </span>
                <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                  📍 {profileData.city}, {profileData.state}
                </span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-5xl font-bold">{profileData.profileComplete}%</div>
            <p className="text-blue-100 mt-1">Profile Complete</p>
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
              className={`flex-1 px-6 py-4 flex items-center justify-center gap-2 font-medium transition-colors duration-200 ${activeTab === tab.id ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50' : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'}`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        {activeTab === 'overview' && (
          isEditing ? (
            <ProfileEdit 
              profileData={profileData}
              onSave={handleSave}
              onCancel={() => setIsEditing(false)}
            />
          ) : (
            <ProfileCard 
              profileData={profileData}
              onEdit={() => setIsEditing(true)}
            />
          )
        )}
        
        {activeTab === 'skills' && (
          <SkillsManager 
            skills={profileData.skills}
            experience={profileData.experience}
            onUpdate={(data) => setProfileData({ ...profileData, ...data })}
          />
        )}
        
        {activeTab === 'documents' && (
          <DocumentUpload 
            documents={profileData.documents}
            onUpdate={(docs) => setProfileData({ ...profileData, documents: docs })}
          />
        )}
        
        {activeTab === 'settings' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Account Settings</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">Change Password</p>
                    <p className="text-sm text-gray-600">Update your password regularly for security</p>
                  </div>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Update
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">Two-Factor Authentication</p>
                    <p className="text-sm text-gray-600">Add an extra layer of security</p>
                  </div>
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                    Enable
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">Delete Account</p>
                    <p className="text-sm text-gray-600">Permanently delete your account and data</p>
                  </div>
                  <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Profile
