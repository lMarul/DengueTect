import { useMemo, useState } from 'react'
import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:5000'

const ALL_SYMPTOMS = [
  {key:'high_fever', label:'High fever (above 38.5°C)'},
  {key:'severe_headache', label:'Severe headache'},
  {key:'pain_behind_eyes', label:'Pain behind the eyes'},
  {key:'muscle_pain', label:'Muscle pain'},
  {key:'joint_pain', label:'Joint pain'},
  {key:'nausea_vomiting', label:'Nausea or vomiting'},
  {key:'skin_rash', label:'Skin rash'},
  {key:'fatigue', label:'Fatigue or extreme tiredness'},
]

export default function Symptoms(){
  const pageSize = 4
  const [page, setPage] = useState(0)
  const [selected, setSelected] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [serverResult, setServerResult] = useState(null)

  const pages = useMemo(() => {
    const chunks = []
    for(let i=0;i<ALL_SYMPTOMS.length;i+=pageSize){chunks.push(ALL_SYMPTOMS.slice(i,i+pageSize))}
    return chunks
  }, [])

  const progress = Math.round(((page) / (pages.length-1)) * 100)

  function toggle(key){
    setSelected(s => ({...s, [key]: !s[key]}))
  }

  async function submit(){
    setSubmitting(true)
    try{
      const symptoms = Object.entries(selected).filter(([,v])=>v).map(([k])=>k)
      const { data } = await axios.post(`${API_BASE}/api/symptoms/submit`, {user_id:1, symptoms})
      setServerResult(data.log)
    }catch(e){
      alert('Submit failed')
    }finally{
      setSubmitting(false)
    }
  }

  return (
    <div className="p-3" style={{minHeight:'100%',backgroundImage:'url(/bg-contours.svg)', backgroundSize:'cover'}}>
      <div className="d-flex align-items-center justify-content-between">
        <h5 className="text-white m-0">Step {page+1} of {pages.length}</h5>
        <div className="text-white-50 small">{progress}%</div>
      </div>
      <div className="progress mt-2" role="progressbar" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100">
        <div className="progress-bar" style={{width:`${progress}%`}}></div>
      </div>

      <div className="card-green mt-3">
        {pages[page].map(item => (
          <div key={item.key} className="form-check mb-2">
            <input className="form-check-input" type="checkbox" checked={!!selected[item.key]} onChange={()=>toggle(item.key)} id={item.key} />
            <label className="form-check-label" htmlFor={item.key}>{item.label}</label>
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-between mt-3">
        <button className="btn btn-outline-light" disabled={page===0} onClick={()=>setPage(p=>Math.max(0,p-1))}>Back</button>
        {page < pages.length-1 ? (
          <button className="btn-cta" onClick={()=>setPage(p=>Math.min(pages.length-1,p+1))}>Next</button>
        ) : (
          <button className="btn-cta" disabled={submitting} onClick={submit}>{submitting? 'Submitting…':'Submit'}</button>
        )}
      </div>

      {serverResult && (
        <div className="card-green mt-3">
          <div className={`badge-risk badge-${serverResult.risk_level}`}>{serverResult.risk_level.toUpperCase()} RISK</div>
          <div className="text-white-50 mt-2">Logged at {new Date(serverResult.created_at).toLocaleString()}</div>
        </div>
      )}
    </div>
  )
}
