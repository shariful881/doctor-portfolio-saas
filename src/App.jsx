import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Home from './pages/Home.jsx'
import Explore from './pages/Explore.jsx'
import DoctorSite from './pages/DoctorSite.jsx'
import ClinicSite from './pages/ClinicSite.jsx'
import Signup from './pages/Signup.jsx'
import Dashboard from './pages/Dashboard.jsx'
import NotFound from './pages/NotFound.jsx'
import SerialStatus from './pages/SerialStatus.jsx'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/d/:slug" element={<DoctorSite />} />
        <Route path="/c/:slug" element={<ClinicSite />} />
        <Route path="/s/:slug" element={<SerialStatus />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard/:slug" element={<Dashboard />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}
