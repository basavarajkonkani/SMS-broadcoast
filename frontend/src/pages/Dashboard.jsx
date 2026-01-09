import { useState, useEffect } from 'react'
import { Routes, Route, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'
import Contacts from './Contacts'
import Groups from './Groups'
import SendSMS from './SendSMS'
import Logs from './Logs'

function DashboardHome() {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/dashboard/stats')
      .then(res => setStats(res.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <h1 style={styles.pageTitle}>SMS Broadcast Dashboard</h1>
      <p style={styles.welcome}>Welcome back, {user?.name}!</p>
      {loading ? <p>Loading...</p> : stats && (
        <>
          <div className="stats-grid-responsive">
            <div className="stat-card-responsive">
              <h3 className="stat-label-responsive">Total Contacts</h3>
              <p className="stat-value-responsive">{stats.totalContacts || 0}</p>
            </div>
            <div className="stat-card-responsive">
              <h3 className="stat-label-responsive">Total Groups</h3>
              <p className="stat-value-responsive">{stats.totalGroups || 0}</p>
            </div>
            <div className="stat-card-responsive">
              <h3 className="stat-label-responsive">SMS Sent</h3>
              <p className="stat-value-responsive">{stats.totalMessages || 0}</p>
            </div>
            <div className="stat-card-responsive">
              <h3 className="stat-label-responsive">This Month</h3>
              <p className="stat-value-responsive">{stats.smsThisMonth || 0}</p>
            </div>
          </div>
          <div className="cta-section-responsive">
            <button 
              className="btn-primary btn-large"
              onClick={() => window.location.href = '/dashboard/send'}
            >
              📱 Send SMS Now
            </button>
          </div>
        </>
      )}
    </div>
  )
}

function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const closeSidebar = () => {
    setSidebarOpen(false)
  }

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  return (
    <div className="layout-responsive">
      {/* Sidebar Overlay for Mobile */}
      <div 
        className={`sidebar-overlay ${sidebarOpen ? 'active' : ''}`}
        onClick={closeSidebar}
      />
      
      {/* Sidebar */}
      <aside className={`sidebar-responsive ${sidebarOpen ? 'active' : ''}`}>
        <h2 style={styles.logo}>SMS Broadcast</h2>
        <nav className="nav-responsive" style={styles.nav}>
          <NavLink 
            to="/dashboard" 
            end 
            style={({isActive}) => ({...styles.navLink, ...(isActive ? styles.navLinkActive : {})})}
            onClick={closeSidebar}
          >
            📊 Dashboard
          </NavLink>
          <NavLink 
            to="/dashboard/contacts" 
            style={({isActive}) => ({...styles.navLink, ...(isActive ? styles.navLinkActive : {})})}
            onClick={closeSidebar}
          >
            👥 Contacts
          </NavLink>
          <NavLink 
            to="/dashboard/groups" 
            style={({isActive}) => ({...styles.navLink, ...(isActive ? styles.navLinkActive : {})})}
            onClick={closeSidebar}
          >
            📋 Groups
          </NavLink>
          <NavLink 
            to="/dashboard/send" 
            style={({isActive}) => ({...styles.navLink, ...(isActive ? styles.navLinkActive : {})})}
            onClick={closeSidebar}
          >
            📱 Send SMS
          </NavLink>
          <NavLink 
            to="/dashboard/logs" 
            style={({isActive}) => ({...styles.navLink, ...(isActive ? styles.navLinkActive : {})})}
            onClick={closeSidebar}
          >
            📄 Logs
          </NavLink>
        </nav>
      </aside>
      
      {/* Main Area */}
      <div className="main-area-responsive">
        <header className="header-responsive">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button 
              className={`hamburger-menu ${sidebarOpen ? 'active' : ''}`}
              onClick={toggleSidebar}
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
            <span style={{ fontSize: 'clamp(14px, 2.5vw, 16px)' }}>
              {user?.name} (Admin)
            </span>
          </div>
          <button onClick={handleLogout} className="btn-secondary">
            Logout
          </button>
        </header>
        
        <main className="main-content-responsive">
          <Routes>
            <Route index element={<DashboardHome />} />
            <Route path="contacts" element={<Contacts />} />
            <Route path="groups" element={<Groups />} />
            <Route path="send" element={<SendSMS />} />
            <Route path="logs" element={<Logs />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

const styles = {
  logo: { 
    fontSize: 'clamp(18px, 4vw, 20px)', 
    fontWeight: '700', 
    marginBottom: '30px', 
    color: '#818cf8' 
  },
  nav: { 
    display: 'flex', 
    flexDirection: 'column', 
    gap: '5px' 
  },
  navLink: { 
    padding: 'clamp(12px, 2.5vw, 15px)', 
    borderRadius: '8px', 
    color: '#9ca3af', 
    textDecoration: 'none', 
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  navLinkActive: { 
    background: '#374151', 
    color: 'white' 
  },
  pageTitle: { 
    fontSize: 'clamp(20px, 5vw, 28px)', 
    fontWeight: '700', 
    color: '#1f2937', 
    marginBottom: '8px' 
  },
  welcome: { 
    color: '#6b7280', 
    marginBottom: 'clamp(20px, 4vw, 30px)',
    fontSize: 'clamp(14px, 2.5vw, 16px)'
  }
}

export default Dashboard
