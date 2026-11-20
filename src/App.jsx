import { Navigate, Route, Routes } from 'react-router-dom'
import CloudHomePage from './pages/CloudHomePage.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<CloudHomePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
