import React, { useState } from 'react'
import JobList from '../components/jobs/JobList'
import JobDetails from '../components/jobs/JobDetails'
import JobFilters from '../components/jobs/JobFilters'
import { dummyJobs } from '../utils/dummyData'

const Jobs = ({ user }) => {
  const [selectedJob, setSelectedJob] = useState(null)
  const [filters, setFilters] = useState({
    location: '',
    skills: [],
    experience: '',
    salary: '',
    type: ''
  })
  const [searchTerm, setSearchTerm] = useState('')

  const filteredJobs = dummyJobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase())
    // Add more filter logic here
    return matchesSearch
  })

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white mb-8">
        <h1 className="text-3xl font-bold mb-4">Find Your Next Opportunity</h1>
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search jobs by title, company, or skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 pl-12 rounded-lg text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <span className="absolute left-4 top-3.5 text-gray-500">🔍</span>
          </div>
          <button className="px-6 py-3 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition-colors duration-200">
            Search
          </button>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Filters Sidebar */}
        <div className="w-80 hidden lg:block">
          <JobFilters filters={filters} setFilters={setFilters} />
        </div>

        {/* Jobs List */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">
              {filteredJobs.length} Jobs Found
            </h2>
            <select className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Most Recent</option>
              <option>Salary: High to Low</option>
              <option>Salary: Low to High</option>
              <option>Most Relevant</option>
            </select>
          </div>

          {selectedJob ? (
            <JobDetails 
              job={selectedJob} 
              onBack={() => setSelectedJob(null)}
              user={user}
            />
          ) : (
            <JobList 
              jobs={filteredJobs}
              onSelectJob={setSelectedJob}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default Jobs