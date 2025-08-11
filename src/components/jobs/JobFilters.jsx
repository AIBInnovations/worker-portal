//src/components/jobs/JobFilters.jsx
import React from 'react'

const JobFilters = ({ filters, setFilters }) => {
  const locations = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Pune']
  const skillCategories = ['Electrician', 'Plumber', 'Carpenter', 'Mason', 'Painter', 'Welder']
  const experienceLevels = ['0-1 years', '1-3 years', '3-5 years', '5+ years']
  const salaryRanges = ['₹10k-20k', '₹20k-30k', '₹30k-40k', '₹40k+']
  const jobTypes = ['Full Time', 'Part Time', 'Contract', 'Temporary']

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Filters</h2>
        <button 
          onClick={() => setFilters({
            location: '',
            skills: [],
            experience: '',
            salary: '',
            type: ''
          })}
          className="text-sm text-blue-600 hover:underline"
        >
          Clear All
        </button>
      </div>
      
      <div className="space-y-6">
        {/* Location Filter */}
        <div>
          <h3 className="font-medium mb-3">Location</h3>
          <div className="space-y-2">
            {locations.map(location => (
              <label key={location} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.location === location}
                  onChange={(e) => setFilters({
                    ...filters,
                    location: e.target.checked ? location : ''
                  })}
                  className="w-4 h-4 text-blue-600"
                />
                <span className="text-sm">{location}</span>
              </label>
            ))}
          </div>
        </div>
        
        {/* Skills Filter */}
        <div>
          <h3 className="font-medium mb-3">Skills</h3>
          <div className="space-y-2">
            {skillCategories.map(skill => (
              <label key={skill} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.skills.includes(skill)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setFilters({
                        ...filters,
                        skills: [...filters.skills, skill]
                      })
                    } else {
                      setFilters({
                        ...filters,
                        skills: filters.skills.filter(s => s !== skill)
                      })
                    }
                  }}
                  className="w-4 h-4 text-blue-600"
                />
                <span className="text-sm">{skill}</span>
              </label>
            ))}
          </div>
        </div>
        
        {/* Experience Filter */}
        <div>
          <h3 className="font-medium mb-3">Experience</h3>
          <select
            value={filters.experience}
            onChange={(e) => setFilters({ ...filters, experience: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Experience</option>
            {experienceLevels.map(level => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>
        </div>
        
        {/* Salary Filter */}
        <div>
          <h3 className="font-medium mb-3">Salary Range</h3>
          <select
            value={filters.salary}
            onChange={(e) => setFilters({ ...filters, salary: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Salaries</option>
            {salaryRanges.map(range => (
              <option key={range} value={range}>{range}</option>
            ))}
          </select>
        </div>
        
        {/* Job Type Filter */}
        <div>
          <h3 className="font-medium mb-3">Job Type</h3>
          <select
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Types</option>
            {jobTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}

export default JobFilters