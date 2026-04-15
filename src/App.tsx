import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Navigation from './sections/Navigation'
import Footer from './sections/Footer'
import HomePage from './pages/HomePage'
import ProjectPage from './pages/ProjectPage'
import ContactPage from './pages/ContactPage'

function App() {
  return (
    <div className="min-h-screen bg-background animate-in fade-in-0 duration-700">
      <Navigation />
      <main className="relative">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
