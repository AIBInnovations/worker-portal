import React from 'react'
import JobCard from './JobCard'

const JobList = ({ jobs, onSelectJob }) => {
  if (jobs.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg shadow">
        <span className="text-6xl">💼</span>
        <p className="mt-4 text-gray-600">No jobs found matching your criteria</p>
        <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Clear Filters
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {jobs.map(job => (
        <JobCard key={job.id} job={job} onSelect={onSelectJob} />
      ))}
    </div>
  )
}

export default JobList