import { useRef, useState } from 'react'
import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:5000'

export default function ReportBite(){
  const inputRef = useRef(null)
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const [streaming, setStreaming] = useState(false)
  const [captured, setCaptured] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [result, setResult] = useState(null)

  async function startCamera(){
    try{
      const stream = await navigator.mediaDevices.getUserMedia({video:true})
      if(videoRef.current){
        videoRef.current.srcObject = stream
        setStreaming(true)
      }
    }catch(e){
      alert('Camera access denied. You can upload a photo instead.')
    }
  }

  function captureFrame(){
    const video = videoRef.current
    const canvas = canvasRef.current
    if(!video || !canvas) return
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const ctx = canvas.getContext('2d')
    ctx.drawImage(video,0,0,canvas.width,canvas.height)
    canvas.toBlob(blob => {
      setCaptured(new File([blob], 'capture.jpg', {type:'image/jpeg'}))
    }, 'image/jpeg', 0.92)
  }

  function onFileSelected(e){
    const file = e.target.files?.[0]
    if(file){ setCaptured(file) }
  }

  function retake(){
    setCaptured(null)
    setResult(null)
  }

  async function usePhoto(){
    if(!captured) return
    setUploading(true)
    try{
      const form = new FormData()
      form.append('image', captured)
      form.append('user_id', '1')
      const { data } = await axios.post(`${API_BASE}/api/bites/analyze`, form)
      setResult(data)
    }catch(err){
      alert('Upload failed')
    }finally{
      setUploading(false)
    }
  }

  return (
    <div className="p-3" style={{minHeight:'100%',backgroundImage:'url(/bg-contours.svg)', backgroundSize:'cover'}}>
      <h4 className="text-white fw-bold">Report a Bite</h4>

      {!captured && (
        <div className="mt-3">
          <div className="upload-frame">
            <input ref={inputRef} type="file" accept="image/*" capture="environment" onChange={onFileSelected} className="form-control" />
            <div className="mt-2 text-white-50">Upload a clear photo of the bite. Or use camera below.</div>
          </div>

          <div className="mt-3 card-green">
            <div className="d-flex align-items-center justify-content-between">
              <div className="d-flex align-items-center gap-2"><span className="badge rounded-pill bg-success">●</span><b>Capture</b></div>
              {!streaming ? (
                <button className="btn-cta" onClick={startCamera}>Start Camera</button>
              ) : (
                <button className="btn-cta" onClick={captureFrame}>Capture</button>
              )}
            </div>
            <div className="mt-2">
              <video ref={videoRef} autoPlay playsInline style={{width:'100%',borderRadius:12}}></video>
              <canvas ref={canvasRef} style={{display:'none'}}></canvas>
            </div>
          </div>
        </div>
      )}

      {captured && (
        <div className="mt-3 card-green text-center">
          <img src={URL.createObjectURL(captured)} alt="preview" style={{maxWidth:'100%',borderRadius:12}} />
          <div className="d-flex justify-content-center gap-2 mt-3">
            <button className="btn btn-outline-light" onClick={retake}>Retake</button>
            <button className="btn-cta" disabled={uploading} onClick={usePhoto}>{uploading? 'Analyzing…' : 'Use Photo'}</button>
          </div>
        </div>
      )}

      {result && (
        <div className="mt-3 card-green">
          <h5 className="m-0">Results</h5>
          <div className="mt-2">
            <span className={`badge-risk badge-${result.risk}`.trim()}>{result.risk?.toUpperCase()} RISK</span>
            <div className="text-white-50 mt-2">Confidence: {(result.confidence*100).toFixed(0)}%</div>
          </div>
        </div>
      )}

      <div className="mt-3 text-white-50 small">
        <ul className="mb-0">
          <li>Position bite at center and ensure good lighting.</li>
          <li>Keep 10–15 cm distance, stay still, avoid cluttered background.</li>
        </ul>
      </div>
    </div>
  )
}
