import { BrowserRouter, Route, Routes } from 'react-router-dom'
import PortfolioCanvas from './components/3d/PortfolioCanvas'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import SectionRail from './components/SectionRail'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import { Interactive3DProvider } from './hooks/useInteractive3D'
import useScrollProgress from './hooks/useScrollProgress'
import './App.css'

function AppContent() {
  useScrollProgress()

  return (
    <div className="app-shell">
      <a
        className="skip-link"
        href="/"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main-content')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }}
      >
        Skip to content
      </a>
      <PortfolioCanvas />
      <Navbar />
      <SectionRail />
      <main id="main-content" tabIndex="-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/about" element={<HomePage />} />
          <Route path="/lab" element={<HomePage />} />
          <Route path="/projects" element={<HomePage />} />
          <Route path="/skills" element={<HomePage />} />
          <Route path="/experience" element={<HomePage />} />
          <Route path="/achievements" element={<HomePage />} />
          <Route path="/currently" element={<HomePage />} />
          <Route path="/contact" element={<HomePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Interactive3DProvider>
        <AppContent />
      </Interactive3DProvider>
    </BrowserRouter>
  )
}

export default App
