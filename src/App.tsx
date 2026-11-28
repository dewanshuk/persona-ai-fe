import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Chat from './pages/Chat'

export default function App() {
  return (
    <div className="shell">
      <div className="ambient" aria-hidden="true">
        <span className="orb orb-a" />
        <span className="orb orb-b" />
        <span className="orb orb-c" />
      </div>
      <Navbar />
      <Routes>
        <Route path="/chat" element={<Chat />} />
        <Route path="*" element={<Navigate to="/chat" replace />} />
      </Routes>
    </div>
  )
}
