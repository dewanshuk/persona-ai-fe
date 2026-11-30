import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Chat from './pages/Chat'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Experience from './pages/Experience'
import Certifications from './pages/Certifications'
import Contact from './pages/Contact'
import { useLocation } from 'react-router-dom'

export default function App() {
  const { pathname } = useLocation()
  const isChat = pathname === '/chat'

  return (
    <div className={'shell' + (isChat ? ' shell-chat' : ' shell-scroll')}>
      <div className="ambient" aria-hidden="true">
        <span className="orb orb-a" />
        <span className="orb orb-b" />
        <span className="orb orb-c" />
      </div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/certifications" element={<Certifications />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/portfolio" element={<Navigate to="/" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
