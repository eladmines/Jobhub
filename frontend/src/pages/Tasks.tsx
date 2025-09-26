import React from 'react'
import EmptyPage from './EmptyPage'

const Tasks: React.FC = () => {
  return (
    <EmptyPage 
      title="Tasks" 
      description="No tasks assigned. You're all caught up!"
    />
  )
}

export default Tasks 