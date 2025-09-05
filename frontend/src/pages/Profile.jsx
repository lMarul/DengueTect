import { useEffect, useState } from 'react'
import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:5000'

export default function Profile(){
  const [user, setUser] = useState(null)
  const [form, setForm] = useState({age:'', location:'', health_conditions:''})

  useEffect(()=>{
    // Demo: ensure user 1 exists
    async function ensureUser(){
      try{
        const r = await axios.post(`${API_BASE}/api/auth/register`, {username:'demo', email:'demo@example.com', password:'demo123'})
        setUser(r.data.user)
      }catch{
        const users = await axios.get(`${API_BASE}/api/users/`)
        setUser(users.data.users[0])
      }
    }
    ensureUser()
  }, [])

  async function save(){
    if(!user) return
    const { data } = await axios.put(`${API_BASE}/api/users/${user.id}`, form)
    setUser(data.user)
  }

  return (
    <div className="p-3" style={{minHeight:'100%',backgroundImage:'url(/bg-contours.svg)', backgroundSize:'cover'}}>
      <h4 className="text-white fw-bold">Profile / Settings</h4>

      <div className="card-green mt-3">
        <h6 className="section-title mb-2">User Info (Optional)</h6>
        <div className="mb-2 text-white-50 small">Provide details to personalize recommendations. This is optional.</div>
        <div className="row g-2">
          <div className="col-6"><input className="form-control" type="number" placeholder="Age" value={form.age} onChange={e=>setForm({...form, age:e.target.value})} /></div>
          <div className="col-6"><input className="form-control" placeholder="Location" value={form.location} onChange={e=>setForm({...form, location:e.target.value})} /></div>
          <div className="col-12"><textarea className="form-control" placeholder="Health Conditions" value={form.health_conditions} onChange={e=>setForm({...form, health_conditions:e.target.value})}></textarea></div>
        </div>
        <button className="btn-cta mt-2" onClick={save}>Save</button>
      </div>

      <div className="card-green mt-3">
        <h6 className="section-title mb-2">Permissions Control</h6>
        <ul className="mb-0 text-white-50 small">
          <li>Camera: used for capturing bite images.</li>
          <li>Storage: save uploads locally for history.</li>
          <li>Location: optional for nearby health services.</li>
        </ul>
      </div>

      <div className="card-green mt-3">
        <h6 className="section-title mb-2">Privacy & Terms</h6>
        <p className="mb-0 text-white-50 small">Your data is stored locally for demo and can be deleted by clearing the database. In production, data is protected under applicable laws and policies.</p>
      </div>

      {user && (
        <div className="card-green mt-3 small text-white-50">
          <div><b>Signed in as:</b> {user.username} ({user.email})</div>
          <div className="mt-1">User ID: {user.id}</div>
        </div>
      )}
    </div>
  )
}
