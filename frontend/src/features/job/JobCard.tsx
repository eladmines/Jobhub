import React, { useState } from 'react'
import './style/JobCard.css'

interface Job {
  company: string
  title: string
  location: string
  years: string
  logo: string
  description: string
}

const JobCard: React.FC<{ job: Job }> = ({ job }) => {
  const [hovered, setHovered] = useState(false)
  const [heartHovered, setHeartHovered] = useState(false)
  return (
    <div
      className="mb-3 p-2 border rounded d-flex flex-column justify-content-between position-relative jobcard-clickable"
      style={{
        minHeight: 120,
        background: '#f8f9fa',
        borderColor: hovered ? '#39f' : '#dee2e6',
        boxShadow: hovered ? '0 0 0 2px #b6e0fe' : undefined,
        cursor: 'pointer',
        transition: 'border-color 0.2s, box-shadow 0.2s',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      tabIndex={0}
      role="button"
      onClick={() => { /* handle click here if needed */ }}
    >
      <span
        className="position-absolute jobcard-heart"
        style={{ top: 8, right: 12, fontSize: 22, color: heartHovered ? '#ff1744' : '#e55353' }}
        onMouseEnter={() => setHeartHovered(true)}
        onMouseLeave={() => setHeartHovered(false)}
      >
        {heartHovered ? '♥' : '♡'}
      </span>
      <div>
        <div className="fw-bold mb-1 d-flex align-items-center">
          <img src={job.logo} alt={job.company + ' logo'} style={{ width: 28, height: 28, objectFit: 'contain', marginRight: 8 }} onError={e => { e.currentTarget.src = 'https://via.placeholder.com/28' }} />
          <span className="text-dark ms-1">{job.title}</span>
        </div>
        <div className="text-muted mb-2" style={{ fontSize: '0.95rem' }}>
          {job.description}
        </div>
      </div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mt-auto" style={{ fontSize: '0.85rem', color: '#888' }}>
        <span>{job.company}</span>
        <span><i className="fas fa-map-marker-alt me-1" />{job.location}</span>
        {job.years && (
          <span><i className="fas fa-briefcase me-1" />{job.years}</span>
        )}
      </div>
    </div>
  )
}

export default JobCard 