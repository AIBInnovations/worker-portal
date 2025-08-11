import React, { useState } from 'react'

const SkillsManager = ({ skills, experience, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [newSkill, setNewSkill] = useState('')
  const [currentSkills, setCurrentSkills] = useState(skills)

  const skillCategories = [
    'Electrician', 'Plumber', 'Carpenter', 'Mason', 'Painter',
    'Welder', 'Mechanic', 'Driver', 'Cook', 'Security Guard'
  ]

  const handleAddSkill = () => {
    if (newSkill && !currentSkills.includes(newSkill)) {
      const updated = [...currentSkills, newSkill]
      setCurrentSkills(updated)
      setNewSkill('')
    }
  }

  const handleRemoveSkill = (skill) => {
    const updated = currentSkills.filter(s => s !== skill)
    setCurrentSkills(updated)
  }

  const handleSave = () => {
    onUpdate({ skills: currentSkills })
    setIsEditing(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold">Skills & Expertise</h3>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Edit Skills
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={() => {
                setCurrentSkills(skills)
                setIsEditing(false)
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Save
            </button>
          </div>
        )}
      </div>

      {isEditing ? (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Add New Skill
            </label>
            <div className="flex gap-2">
              <select
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select a skill</option>
                {skillCategories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <button
                onClick={handleAddSkill}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Add
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Current Skills
            </label>
            <div className="flex flex-wrap gap-2">
              {currentSkills.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full flex items-center gap-2"
                >
                  {skill}
                  <button
                    onClick={() => handleRemoveSkill(skill)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex flex-wrap gap-2 mb-4">
            {currentSkills.map((skill, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
          <p className="text-gray-600">
            <span className="font-medium">Experience:</span> {experience} years
          </p>
        </div>
      )}
    </div>
  )
}

export default SkillsManager