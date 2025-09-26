import React from 'react'
import EmptyPage from './EmptyPage'

const Jobs: React.FC = () => {
  return (
    <EmptyPage 
      title="Jobs" 
      description="No jobs available at the moment. Check back later for new opportunities."
    />
  )
}

export default Jobs 