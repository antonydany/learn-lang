import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useStore } from './store'
import { Navbar } from './components/Navbar'
import { Sidebar } from './components/Sidebar'
import { Footer } from './components/Footer'
import { ToastContainer } from './components/Toast'
import { HomePage } from './pages/HomePage'
import { LanguagePage } from './pages/LanguagePage'
import { LessonPage } from './pages/LessonPage'

function AppLayout() {
  const { theme } = useStore()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">Saltar al contenido principal</a>
      <ToastContainer />
      <Navbar onToggleSidebar={() => setSidebarOpen(o => !o)} />
      <div className="layout-wrapper">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="content-area" id="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/language/:id" element={<LanguagePage />} />
            <Route path="/language/:id/lesson/:lessonId" element={<LessonPage />} />
          </Routes>
        </main>
      </div>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  )
}
