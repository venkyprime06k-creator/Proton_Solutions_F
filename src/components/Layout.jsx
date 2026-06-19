import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';

export default function Layout() {
  const { user, logout } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/features', label: 'Features' },
    { to: '/pricing', label: 'Pricing' },
    { to: '/announcements', label: 'Announcements', icon: 'fa-bullhorn' },
    { to: '/contact', label: 'Contact' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col bg-dark text-text-main">
      {/* Background Effects */}
      <div className="bg-grid fixed inset-0 pointer-events-none z-0"></div>
      <div className="bg-orbs fixed inset-0 pointer-events-none z-0">
        <div className="orb orb-cyan"></div>
        <div className="orb orb-violet"></div>
      </div>

      {/* Navigation */}
      <header className="fixed top-0 left-0 w-full z-50 border-b border-white/5 bg-dark/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="flex items-center gap-2 text-xl font-bold font-display">
              <span className="text-cyan text-2xl">🧠</span>
              <span className="text-white">Proton Solutions</span>
              <span className="text-xs text-text-muted hidden sm:inline font-normal self-end mb-0.5">powered by Open Intelligence</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex gap-8 text-sm font-medium">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`transition-colors flex items-center gap-1 ${location.pathname === link.to ? 'text-cyan' : 'text-text-muted hover:text-white'}`}
                >
                  {link.icon && <i className={`fa-solid ${link.icon} text-xs`}></i>}
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Auth Buttons */}
            <div className="hidden md:flex gap-4">
              {user ? (
                <>
                  <Link to="/dashboard" className="bg-transparent text-white border border-white/20 font-semibold py-2 px-5 rounded-lg hover:border-cyan transition-all">
                    Dashboard
                  </Link>
                  <button onClick={handleLogout} className="bg-transparent text-red-400 border border-red-500/20 font-semibold py-2 px-5 rounded-lg hover:border-red-500/50 hover:bg-red-500/5 transition-all">
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="bg-transparent text-white border border-white/20 font-semibold py-2 px-5 rounded-lg hover:border-cyan transition-all">
                    Sign In
                  </Link>
                  <Link to="/signup" className="bg-gradient-to-r from-cyan to-violet text-dark font-semibold py-2 px-5 rounded-lg shadow-lg hover:shadow-cyan/25 transition-all">
                    Start Building
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white text-2xl"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <i className={`fa-solid ${mobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pt-4 border-t border-white/10">
              <div className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`py-2 transition-colors flex items-center gap-2 ${location.pathname === link.to ? 'text-cyan' : 'text-text-muted'}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.icon && <i className={`fa-solid ${link.icon} text-xs`}></i>}
                    {link.label}
                  </Link>
                ))}
                <div className="border-t border-white/10 pt-3 mt-2 flex flex-col gap-3">
                  {user ? (
                    <>
                      <Link to="/dashboard" className="bg-transparent text-white border border-white/20 text-center py-2 rounded-lg" onClick={() => setMobileMenuOpen(false)}>
                        Dashboard
                      </Link>
                      <button onClick={handleLogout} className="bg-transparent text-red-400 border border-red-500/20 text-center py-2 rounded-lg">
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <>
                      <Link to="/login" className="bg-transparent text-white border border-white/20 text-center py-2 rounded-lg" onClick={() => setMobileMenuOpen(false)}>
                        Sign In
                      </Link>
                      <Link to="/signup" className="bg-gradient-to-r from-cyan to-violet text-dark font-semibold text-center py-2 rounded-lg" onClick={() => setMobileMenuOpen(false)}>
                        Start Building
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-20 relative z-10">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#06080d] border-t border-white/5 py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <Link to="/" className="flex items-center gap-2 text-xl font-bold mb-4">
                <span className="text-cyan text-2xl">🧠</span>
                <span className="text-white">Proton Solutions</span>
                <span className="text-xs text-text-muted font-normal block mt-0.5">powered by Open Intelligence</span>
              </Link>
              <p className="text-text-muted text-sm">
                Build, deploy, and scale autonomous AI agents with enterprise-grade control.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-text-muted">
                <li><Link to="/features" className="hover:text-cyan transition-colors">Features</Link></li>
                <li><Link to="/pricing" className="hover:text-cyan transition-colors">Pricing</Link></li>
                <li><Link to="/announcements" className="hover:text-cyan transition-colors">Announcements</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-text-muted">
                <li><Link to="/contact" className="hover:text-cyan transition-colors">Contact</Link></li>
                <li><Link to="/privacy" className="hover:text-cyan transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-cyan transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="text-text-muted hover:text-cyan transition-colors text-xl"><i className="fa-brands fa-github"></i></a>
                <a href="#" className="text-text-muted hover:text-cyan transition-colors text-xl"><i className="fa-brands fa-twitter"></i></a>
                <a href="#" className="text-text-muted hover:text-cyan transition-colors text-xl"><i className="fa-brands fa-discord"></i></a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/5 mt-8 pt-8 text-center text-text-muted text-sm">
            &copy; {new Date().getFullYear()} Proton Solutions, powered by Open Intelligence. All rights reserved. Powered by Groq & OpenRouter.
          </div>
        </div>
      </footer>
    </div>
  );
}
