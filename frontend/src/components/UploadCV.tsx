import React from 'react'
import { CCard, CCardBody, CFormInput, CInputGroup, CFormLabel } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilCloudUpload } from '@coreui/icons'

const UploadCV: React.FC = () => {
  return (
    <CCard className="mb-4 border-0">
      <CCardBody>
        <div className="d-flex align-items-center mb-2">
          <CIcon icon={cilCloudUpload} className="me-2 text-primary" size="lg" />
          <strong>Upload Your CV</strong>
        </div>
        <div className="mb-2 text-muted" style={{ fontSize: '0.95rem' }}>
          Please upload your CV in PDF or Word format. Ensure that your CV is up to date and highlights your relevant skills and experiences.
        </div>
        <CFormLabel htmlFor="cv-upload" className="visually-hidden">Upload CV</CFormLabel>
        <CInputGroup className="mt-3">
          <CFormInput type="file" id="cv-upload" accept=".pdf,.doc,.docx" />
        </CInputGroup>
      </CCardBody>
    </CCard>
  )
}

export default UploadCV 