import { useState, useEffect, useRef, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Canvas } from '@react-three/fiber'
import { Toaster } from 'react-hot-toast'
import { AnimatePresence } from 'framer-motion'

import Scene from './three/Scene'
import Loader from './components/Loader'
import Navigation from './components/Navigation'
import HomePage from './pages/HomePage'
import BlogPage from './pages/BlogPage'
import BlogPostPage from './pages/BlogPostPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import AdminLayout from './pages/admin/AdminLayout'
import Dashboard from './pages/admin/Dashboard'
import ManageBlog from './pages/admin/ManageBlog'
import ManageProjects from './pages/admin/ManageProjects'
import ManageContacts from './pages/admin/ManageContacts'
import ProtectedRoute from './components/ProtectedRoute'
import useAuthStore from './store/authStore'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [showCanvas, setShowCanvas] = useState(true)
  const getMe = useAuthStore((state) => state.getMe)

  useEffect(() => {
    // Check auth status on mount
    getMe()
    
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 2500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (isLoading) return

    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? scrollTop / docHeight : 0
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isLoading])

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <Router>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1a1a2e',
            color: '#fff',
            border: '1px solid rgba(0, 255, 255, 0.2)',
          },
        }}
      />

      <AnimatePresence mode="wait">
        {isLoading && <Loader key="loader" />}
      </AnimatePresence>

      {!isLoading && (
        <>
          {/* 3D Canvas - only show on home page */}
          {showCanvas && (
            <div className="canvas-container">
              <Canvas
                camera={{ position: [0, 0, 10], fov: 60 }}
                dpr={[1, 2]}
                gl={{ antialias: true, alpha: true }}
              >
                <Suspense fallback={null}>
                  <Scene 
                    scrollProgress={scrollProgress} 
                    mousePosition={mousePosition}
                  />
                </Suspense>
              </Canvas>
            </div>
          )}

          <Routes>
            {/* Public Routes */}
            <Route path="/" element={
              <>
                <Navigation scrollProgress={scrollProgress} />
                <HomePage setShowCanvas={setShowCanvas} />
              </>
            } />
            <Route path="/blog" element={
              <>
                <Navigation scrollProgress={0} />
                <BlogPage setShowCanvas={setShowCanvas} />
              </>
            } />
            <Route path="/blog/:slug" element={
              <>
                <Navigation scrollProgress={0} />
                <BlogPostPage setShowCanvas={setShowCanvas} />
              </>
            } />
            <Route path="/login" element={<LoginPage setShowCanvas={setShowCanvas} />} />
            <Route path="/register" element={<RegisterPage setShowCanvas={setShowCanvas} />} />

            {/* Admin Routes */}
            <Route path="/admin" element={
              <ProtectedRoute adminOnly>
                <AdminLayout setShowCanvas={setShowCanvas} />
              </ProtectedRoute>
            }>
              <Route index element={<Dashboard />} />
              <Route path="blog" element={<ManageBlog />} />
              <Route path="projects" element={<ManageProjects />} />
              <Route path="contacts" element={<ManageContacts />} />
            </Route>
          </Routes>
        </>
      )}
    </Router>
  )
}

export default App
