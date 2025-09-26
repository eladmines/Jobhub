import React from 'react'
import { CCard, CCardBody, CFormInput, CInputGroup, CButton } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilSearch } from '@coreui/icons'

const JobSearch: React.FC = () => {
  return (
    <CCard className="mb-4 border-0">
      <CCardBody>
        <div className="d-flex align-items-center mb-2">
          <CIcon icon={cilSearch} className="me-2 text-primary" size="lg" />
          <strong>Job Search</strong>
        </div>
        <div className="mb-2 text-muted" style={{ fontSize: '0.95rem' }}>
          Use the search feature to find job opportunities that match your skills and interests. Simply enter relevant keywords or job titles, and we'll help you discover positions that align with your career goals.
        </div>
        <CInputGroup className="mt-3">
          <CFormInput placeholder="Search for jobs" />
          <CButton color="secondary" type="button">
            <CIcon icon={cilSearch} />
          </CButton>
        </CInputGroup>
      </CCardBody>
    </CCard>
  )
}

export default JobSearch 