import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import useAuthStore from '../store/authStore'

const navItems = [
  { name: 'Home', href: '/', section: 'hero' },
  { name: 'About', href: '/#about', section: 'about' },
  { name: 'Skills', href: '/#skills', section: 'skills' },
  { name: 'Projects', href: '/#projects', section: 'projects' },
  { name: 'Services', href: '/#services', section: 'services' },
  { name: 'Blog', href: '/blog', section: null },
  { name: 'Contact', href: '/#contact', section: 'contact' },
]

const Navigation = ({ scrollProgress = 0 }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const location = useLocation()
  const { isAuthenticated, user, logout } = useAuthStore()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    // Determine active section based on scroll progress (only on home page)
    if (location.pathname === '/') {
      if (scrollProgress < 0.15) setActiveSection('hero')
      else if (scrollProgress < 0.30) setActiveSection('about')
      else if (scrollProgress < 0.45) setActiveSection('skills')
      else if (scrollProgress < 0.60) setActiveSection('projects')
      else if (scrollProgress < 0.75) setActiveSection('services')
      else setActiveSection('contact')
    }
  }, [scrollProgress, location])

  const handleNavClick = (item) => {
    setIsMobileMenuOpen(false)
    
    if (item.section && location.pathname === '/') {
      const element = document.getElementById(item.section)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'py-3' : 'py-5'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className={`mx-4 md:mx-8 rounded-2xl transition-all duration-300 ${
          isScrolled ? 'glass shadow-lg' : 'bg-transparent'
        }`}>
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400/20 to-purple-500/20 border border-cyan-400/30 flex items-center justify-center group-hover:border-cyan-400/60 transition-colors">
                <span className="text-xl font-bold gradient-text">S</span>
              </div>
              <span className="hidden md:block font-semibold text-white group-hover:text-cyan-400 transition-colors">
                Sakith
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = item.section 
                  ? activeSection === item.section && location.pathname === '/'
                  : location.pathname === item.href
                  
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => handleNavClick(item)}
                    className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                      isActive ? 'text-cyan-400' : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <motion.div
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan-400"
                        layoutId="activeIndicator"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                )
              })}
            </div>

            {/* Auth & CTA */}
            <div className="hidden md:flex items-center gap-3">
              {isAuthenticated ? (
                <div className="flex items-center gap-3">
                  {user?.role === 'admin' && (
                    <Link
                      to="/admin"
                      className="px-3 py-1.5 text-sm text-cyan-400 hover:bg-cyan-400/10 rounded-lg transition-colors"
                    >
                      Dashboard
                    </Link>
                  )}
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center">
                      <span className="text-white text-sm font-bold">
                        {user?.name?.charAt(0) || 'U'}
                      </span>
                    </div>
                    <button
                      onClick={logout}
                      className="text-white/60 hover:text-white text-sm"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm text-white/70 hover:text-white transition-colors"
                >
                  Login
                </Link>
              )}
              <motion.a
                href="#contact"
                className="btn-primary text-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Hire Me
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              className="absolute top-20 left-4 right-4 glass rounded-2xl p-6"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => handleNavClick(item)}
                    className={`px-4 py-3 rounded-lg text-center transition-colors ${
                      (item.section && activeSection === item.section) ||
                      location.pathname === item.href
                        ? 'bg-cyan-400/10 text-cyan-400'
                        : 'text-white/70 hover:bg-white/5'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                
                <div className="border-t border-white/10 mt-2 pt-4 flex flex-col gap-2">
                  {isAuthenticated ? (
                    <>
                      {user?.role === 'admin' && (
                        <Link
                          to="/admin"
                          className="px-4 py-3 rounded-lg text-center text-cyan-400 hover:bg-cyan-400/10"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          Dashboard
                        </Link>
                      )}
                      <button
                        onClick={() => {
                          logout()
                          setIsMobileMenuOpen(false)
                        }}
                        className="px-4 py-3 rounded-lg text-center text-white/70 hover:bg-white/5"
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <Link
                      to="/login"
                      className="px-4 py-3 rounded-lg text-center text-white/70 hover:bg-white/5"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Login
                    </Link>
                  )}
                  <a
                    href="#contact"
                    className="btn-primary text-center"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Hire Me
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navigation
