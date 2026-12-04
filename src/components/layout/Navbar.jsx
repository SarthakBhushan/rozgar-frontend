import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { LogOut, Menu, Search, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [navQuery, setNavQuery] = useState('')

  function handleLogout() {
    logout()
    navigate('/')
  }

  function handleNavSearch(e) {
    e.preventDefault()
    const q = navQuery.trim()
    setMobileOpen(false)
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search')
  }

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4 py-3">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 flex-shrink-0">
          <div className="w-8 h-8 bg-navy-700 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">K</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-base text-gray-900 tracking-tight">KaroBiz</span>
            <span className="bg-ember-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">B2B</span>
          </div>
        </Link>

        {/* Omnisearch (desktop) */}
        <form
          onSubmit={handleNavSearch}
          className="hidden lg:flex flex-1 max-w-md items-center border border-gray-300 focus-within:border-navy-700 rounded-lg overflow-hidden bg-gray-50 focus-within:bg-white transition-colors"
        >
          <Search className="w-4 h-4 text-gray-400 ml-3 flex-shrink-0" />
          <input
            type="text"
            value={navQuery}
            onChange={(e) => setNavQuery(e.target.value)}
            placeholder="Search products, services, or business needs..."
            className="w-full px-2.5 py-1.5 text-sm bg-transparent text-gray-900 placeholder-gray-400 focus:outline-none min-w-0"
          />
          <button
            type="submit"
            className="bg-navy-700 hover:bg-navy-800 text-white px-3.5 py-1.5 text-xs font-semibold flex-shrink-0 transition-colors"
          >
            Search
          </button>
        </form>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-5 flex-shrink-0">
          <Link to="/businesses" className="text-sm text-gray-600 hover:text-gray-900 transition-colors whitespace-nowrap">
            Suppliers
          </Link>
          <Link to="/rfq/open" className="text-sm text-gray-600 hover:text-gray-900 transition-colors whitespace-nowrap">
            Open RFQs
          </Link>
          {isAuthenticated && (
            <Link
              to={user?.role === 'ADMIN' ? '/admin' : '/dashboard'}
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors whitespace-nowrap"
            >
              {user?.role === 'ADMIN' ? 'Admin Console' : 'Dashboard'}
            </Link>
          )}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-2.5 flex-shrink-0">
          {isAuthenticated ? (
            <>
              <span className="text-sm text-gray-600">
                {user?.name?.split(' ')[0]}
              </span>
              <button onClick={handleLogout} className="btn-ghost flex items-center gap-1.5">
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost whitespace-nowrap">Sign in</Link>
              <Link to="/register" className="btn-primary whitespace-nowrap">Join KaroBiz</Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-1 text-gray-600"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-3">
          <form onSubmit={handleNavSearch} className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
            <input
              type="text"
              value={navQuery}
              onChange={(e) => setNavQuery(e.target.value)}
              placeholder="Search products or services..."
              className="w-full px-3 py-2 text-sm focus:outline-none min-w-0"
            />
            <button type="submit" className="bg-navy-700 text-white px-3.5 py-2 text-xs font-semibold flex-shrink-0">
              Search
            </button>
          </form>
          <Link to="/businesses" className="block text-sm text-gray-700 py-1" onClick={() => setMobileOpen(false)}>Suppliers</Link>
          <Link to="/rfq/open" className="block text-sm text-gray-700 py-1" onClick={() => setMobileOpen(false)}>Open RFQs</Link>
          {isAuthenticated ? (
            <>
              <Link
                to={user?.role === 'ADMIN' ? '/admin' : '/dashboard'}
                className="block text-sm text-gray-700 py-1"
                onClick={() => setMobileOpen(false)}
              >
                {user?.role === 'ADMIN' ? 'Admin Console' : 'Dashboard'}
              </Link>
              <button onClick={() => { handleLogout(); setMobileOpen(false) }} className="block text-sm text-red-600 py-1">Logout</button>
            </>
          ) : (
            <div className="flex gap-2 pt-1">
              <Link to="/login" className="btn-secondary flex-1 text-center" onClick={() => setMobileOpen(false)}>Sign in</Link>
              <Link to="/register" className="btn-primary flex-1 text-center" onClick={() => setMobileOpen(false)}>Join</Link>
            </div>
          )}
        </div>
      )}
    </header>
  )
}
