import React from 'react'
import EmptyPage from './EmptyPage'

const Meetups: React.FC = () => {
  return (
    <EmptyPage 
      title="Meetups" 
      description="No meetups scheduled. Check back for upcoming networking events."
    />
  )
}

export default Meetups 