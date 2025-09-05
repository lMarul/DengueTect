import { useLocation } from 'react-router-dom'

export default function Results(){
  const { state } = useLocation()
  const risk = state?.risk || 'low'
  const confidence = state?.confidence || 0.55

  const guidance = {
    low: 'Minimal dengue signs. Continue monitoring and standard mosquito prevention.',
    moderate: 'Possible dengue infection. Monitor closely for 24–48 hours.',
    high: 'Strong indication of dengue. Seek immediate medical attention.'
  }[risk]

  return (
    <div className="p-3" style={{minHeight:'100%',backgroundImage:'url(/bg-contours.svg)', backgroundSize:'cover'}}>
      <h4 className="text-white fw-bold">Results</h4>
      <div className="card-green mt-3">
        <div className="d-flex flex-column align-items-center">
          <div className={`badge-risk badge-${risk}`}>{risk.toUpperCase()} RISK</div>
          <div className="display-6 fw-bold mt-2 text-white">{(confidence*100).toFixed(0)}%</div>
          <div className="text-white-50 mt-2 text-center">{guidance}</div>
        </div>
      </div>
    </div>
  )
}
