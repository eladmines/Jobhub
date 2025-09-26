import React from 'react';
import { CCard, CCardBody, CRow, CCol } from '@coreui/react';
import RecommendedJobs from '../features/job/RecommendedJobs';
import JobSearch from '../features/job/JobSearch';
import UploadCV from '../components/UploadCV';


const dividerStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '0 12px',
};

const verticalLine: React.CSSProperties = {
  width: '1px',
  background: '#ddd',
  height: '60%',
  minHeight: 60,
  margin: '0 0 2px 0',
};

const orCircle: React.CSSProperties = {
  fontWeight: 600,
  color: '#888',
  background: '#fff',
  borderRadius: '50%',
  width: 28,
  height: 28,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
  margin: '6px 0',
  border: '1px solid #ddd',
  fontSize: 13,
};

const sectionStyle: React.CSSProperties = {
  minWidth: 0,
  padding: '16px 8px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
};


const jobs = [
  {
    company: 'intel',
    title: 'Graph Compiler Engineer',
    location: 'Tel Aviv, Tel Aviv, Israel',
    years: '5+ years',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/c/c9/Intel-logo.svg',
    description: '',
  },
  {
    company: 'meta',
    title: 'Research Scientist Intern, Central Applied Science (PhD)',
    location: 'Not available',
    years: '',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png',
    description: 'Not available',
  },
  {
    company: 'apple',
    title: 'SW Engineering Student (Herzliya)',
    location: 'Herzliya',
    years: '',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
    description: 'Not available',
  },
  {
    company: 'intel',
    title: 'Graph Compiler Team Manager',
    location: 'Tel Aviv, Tel Aviv, Israel',
    years: '2+ years in a leadership or management role',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/c/c9/Intel-logo.svg',
    description: '',
  },
];

const Dashboard = () => (
  <CRow className="justify-content-center mt-4 g-4">
    <CCol xs={12} lg={8}>
      <CCard>
        <CCardBody>
          <div className="d-flex flex-column flex-md-row align-items-stretch justify-content-center" style={{ gap: 0 }}>
            {/* Job Search */}
            <div className="flex-fill" style={sectionStyle}>
              <JobSearch />
            </div>
  
            <div style={dividerStyle} className="d-none d-md-flex">
              <div style={verticalLine}></div>
              <div style={orCircle}>OR</div>
              <div style={verticalLine}></div>
            </div>
            {/* Upload CV */}
            <div className="flex-fill" style={sectionStyle}>
              <UploadCV />
            </div>
          </div>
        </CCardBody>
      </CCard>
    </CCol>
    <CCol xs={12} lg={4}>
      <RecommendedJobs jobs={jobs} />
    </CCol>
  </CRow>
);

export default Dashboard; 