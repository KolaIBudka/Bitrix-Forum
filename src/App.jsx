import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { NotificationProvider } from './contexts/NotificationContext'
import { MobileProvider } from './contexts/MobileContext'
import Header from './components/Layout/Header'
import MainContent from './components/Layout/MainContent'
import './index.css'

const AppWithRouter = () => {
  const { user } = useAuth()

  if (!user) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Загрузка форума...</p>
      </div>
    )
  }

  return (
    <Router>
      <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
        <Header />
        <Routes>
          <Route path="/" element={<MainContent initialView="forums" />} />
          <Route path="/forums" element={<MainContent initialView="forums" />} />
          <Route path="/forum/:forumId/:forumSlug" element={<MainContent initialView="topics" />} />
          <Route path="/topic/:topicId/:topicSlug" element={<MainContent initialView="posts" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  )
}

function App() {
  return (
    <MobileProvider>
      <NotificationProvider>
        <AuthProvider>
          <AppWithRouter />
        </AuthProvider>
      </NotificationProvider>
    </MobileProvider>
  )
}

export default App