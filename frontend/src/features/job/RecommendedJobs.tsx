import React from 'react'
import { CCard, CCardHeader, CCardBody } from '@coreui/react'
import JobCard from './JobCard'

interface Job {
  company: string
  title: string
  location: string
  years: string
  logo: string
  description: string
}

const RecommendedJobs: React.FC<{ jobs: Job[] }> = ({ jobs }) => (
  <CCard className="mb-4">
    <CCardHeader>
      <strong>Recommended Jobs</strong> <span className="text-muted">| For You</span>
    </CCardHeader>
    <CCardBody style={{ maxHeight: 350, overflowY: 'auto' }}>
      {jobs.map((job, idx) => (
        <JobCard key={idx} job={job} />
      ))}
    </CCardBody>
  </CCard>
)

export default RecommendedJobs 