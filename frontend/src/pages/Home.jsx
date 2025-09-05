import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div className="p-3" style={{backgroundImage:'url(/bg-contours.svg)', backgroundSize:'cover', minHeight:'100%'}}>
      <div className="text-center my-3">
        <h2 className="text-white fw-bold">Report a Bite</h2>
        <div className="mx-auto my-3" style={{width:180,height:180,borderRadius:'50%',background:'rgba(255,255,255,0.08)',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'inset 0 0 20px rgba(0,0,0,0.35)'}}>
          <Link to="/report" className="btn btn-light rounded-circle" style={{width:120,height:120,display:'flex',alignItems:'center',justifyContent:'center',fontSize:36}}>📷</Link>
        </div>
      </div>

      <div className="card-green mt-4">
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-2">
            <span className="badge rounded-pill bg-success">●</span>
            <h5 className="m-0 section-title">Learn About Dengue</h5>
          </div>
          <Link to="/education" className="btn-cta">Open</Link>
        </div>
        <p className="mt-2 mb-0 text-white-50">Educational hub with videos, infographics, and articles on transmission, symptoms, prevention, and treatment.</p>
      </div>

      <div className="card-green mt-3">
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-2">
            <span className="badge rounded-pill bg-warning text-dark">●</span>
            <h5 className="m-0 section-title">Check Symptoms</h5>
          </div>
          <Link to="/symptoms" className="btn-cta">Start</Link>
        </div>
        <p className="mt-2 mb-0 text-white-50">Guided checklist to assess possible dengue risk.</p>
      </div>

      <div className="card-green mt-3">
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-2">
            <span className="badge rounded-pill bg-danger">●</span>
            <h5 className="m-0 section-title">Users & Accounts</h5>
          </div>
          <Link to="/profile" className="btn-cta">Manage</Link>
        </div>
        <p className="mt-2 mb-0 text-white-50">Create/manage profiles, view bite history and symptom logs.</p>
      </div>
    </div>
  )
}
