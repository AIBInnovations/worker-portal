import React from 'react'
import { formatDate } from '../../utils/helpers'

const ProfileCard = ({ profileData, onEdit }) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <h2 className="text-2xl font-bold">Personal Information</h2>
        <button
          onClick={onEdit}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
        >
          Edit Profile
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="text-sm text-gray-500">Full Name</label>
          <p className="font-medium text-lg">{profileData.name}</p>
        </div>
        
        <div>
          <label className="text-sm text-gray-500">Email Address</label>
          <p className="font-medium text-lg">{profileData.email}</p>
        </div>
        
        <div>
          <label className="text-sm text-gray-500">Mobile Number</label>
          <p className="font-medium text-lg">{profileData.mobile}</p>
        </div>
        
        <div>
          <label className="text-sm text-gray-500">Aadhaar Number</label>
          <p className="font-medium text-lg">{profileData.aadhaar}</p>
        </div>
        
        <div>
          <label className="text-sm text-gray-500">Address</label>
          <p className="font-medium text-lg">{profileData.address}</p>
        </div>
        
        <div>
          <label className="text-sm text-gray-500">City</label>
          <p className="font-medium text-lg">{profileData.city}</p>
        </div>
        
        <div>
          <label className="text-sm text-gray-500">State</label>
          <p className="font-medium text-lg">{profileData.state}</p>
        </div>
        
        <div>
          <label className="text-sm text-gray-500">Pin Code</label>
          <p className="font-medium text-lg">{profileData.pincode}</p>
        </div>
        
        <div>
          <label className="text-sm text-gray-500">Education</label>
          <p className="font-medium text-lg">{profileData.education}</p>
        </div>
        
        <div>
          <label className="text-sm text-gray-500">Experience</label>
          <p className="font-medium text-lg">{profileData.experience} years</p>
        </div>
        
        <div>
          <label className="text-sm text-gray-500">Member Since</label>
          <p className="font-medium text-lg">{formatDate(profileData.joinedDate)}</p>
        </div>
        
        <div>
          <label className="text-sm text-gray-500">Account Status</label>
          <p className="font-medium text-lg">
            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
              {profileData.status.charAt(0).toUpperCase() + profileData.status.slice(1)}
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default ProfileCard