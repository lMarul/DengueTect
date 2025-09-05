import { useEffect, useState } from 'react'
import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:5000'

export default function Education(){
  const [content, setContent] = useState({articles:[], videos:[], infographics:[]})

  useEffect(()=>{
    axios.get(`${API_BASE}/api/education/content`).then(r=>setContent(r.data)).catch(()=>{})
  }, [])

  return (
    <div className="p-3" style={{minHeight:'100%',backgroundImage:'url(/bg-contours.svg)', backgroundSize:'cover'}}>
      <h4 className="text-white fw-bold">Learn About Dengue</h4>

      <section className="card-green mt-3">
        <h6 className="section-title">Articles</h6>
        <ul className="mb-0">
          {content.articles.map((a,i)=> (
            <li key={i}><a className="link-light" href={a.url} target="_blank" rel="noreferrer">{a.title}</a></li>
          ))}
        </ul>
      </section>

      <section className="card-green mt-3">
        <h6 className="section-title">Videos</h6>
        <ul className="mb-0">
          {content.videos.map((v,i)=> (
            <li key={i}><a className="link-light" href={v.url} target="_blank" rel="noreferrer">{v.title}</a></li>
          ))}
        </ul>
      </section>

      <section className="card-green mt-3">
        <h6 className="section-title">Infographics</h6>
        <ul className="mb-0">
          {content.infographics.map((g,i)=> (
            <li key={i}><a className="link-light" href={g.url} target="_blank" rel="noreferrer">{g.title}</a></li>
          ))}
        </ul>
      </section>
    </div>
  )
}
