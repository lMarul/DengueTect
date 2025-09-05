import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import ReportBite from './pages/ReportBite.jsx'
import Results from './pages/Results.jsx'
import Symptoms from './pages/Symptoms.jsx'
import Education from './pages/Education.jsx'
import Profile from './pages/Profile.jsx'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/report" element={<ReportBite />} />
        <Route path="/results" element={<Results />} />
        <Route path="/symptoms" element={<Symptoms />} />
        <Route path="/education" element={<Education />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}
