import { useState } from 'react'
import Sidebar from './Sidebar'
import './Layout.css'

function Layout({ children, activeModule, onNavigate }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleNavigate = (id) => {
    onNavigate(id)
    setSidebarOpen(false)
  }

  return (
    <div className="layout">
      <Sidebar
        activeModule={activeModule}
        onNavigate={handleNavigate}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="layout__main">
        {/* Mobile top bar */}
        <header className="layout__topbar">
          <button
            id="hamburger-btn"
            className="layout__hamburger"
            onClick={() => setSidebarOpen(true)}
            aria-label="Abrir menú de navegación"
          >
            <span /><span /><span />
          </button>
          <div className="layout__topbar-brand">
            <div className="layout__topbar-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 11l19-9-9 19-2-8-8-2z"/>
              </svg>
            </div>
            <span className="layout__topbar-name">Cocina Económica</span>
          </div>
        </header>

        <main className="layout__content">
          {children}
        </main>
      </div>
    </div>
  )
}

export default Layout
