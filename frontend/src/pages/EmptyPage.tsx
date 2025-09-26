import React from 'react'
import { CCard, CCardBody, CCardHeader, CCol, CRow } from '@coreui/react'

interface EmptyPageProps {
  title: string
  description?: string
}

const EmptyPage: React.FC<EmptyPageProps> = ({ title, description = 'This page is currently empty.' }) => {
  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardHeader>
            <strong>{title}</strong>
          </CCardHeader>
          <CCardBody>
            <div className="text-center py-5">
              <h4 className="text-muted">{title}</h4>
              <p className="text-muted">{description}</p>
              <div className="mt-4">
                <div className="d-inline-block p-4 bg-light rounded">
                  <i className="fas fa-inbox fa-3x text-muted"></i>
                </div>
              </div>
            </div>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}

export default EmptyPage 