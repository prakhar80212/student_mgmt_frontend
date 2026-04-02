import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  LayoutDashboard, Users, GraduationCap, LogOut,
  Shield, ChevronRight, Menu, X, Camera
} from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'

const NAV = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/students',  icon: GraduationCap,   label: 'Students'  },
  { to: '/scraper',   icon: Camera,          label: 'Scraper'   },
]
const ADMIN_NAV = [
  { to: '/users', icon: Users, label: 'All Users' },
]

export default function Layout() {
  const { user, isAdmin, logout } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully')
    navigate('/login')
  }

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
      isActive
        ? 'bg-brand-600 text-white shadow-sm'
        : 'text-surface-600 hover:bg-surface-100 hover:text-surface-900'
    }`

  const Sidebar = () => (
    <aside className="flex flex-col h-full w-64 bg-white border-r border-surface-200 px-4 py-6 gap-1">
      {/* Logo */}
      <div className="flex items-center gap-3 px-3 mb-8">
        <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center shadow-sm">
          <GraduationCap className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="font-display font-bold text-surface-900 text-base leading-none">StudentHub</p>
          <p className="text-xs text-surface-400 font-mono mt-0.5">Management Portal</p>
        </div>
      </div>

      {/* Nav */}
      <p className="text-[11px] font-semibold uppercase tracking-widest text-surface-400 px-3 mb-2">
        Navigation
      </p>
      {NAV.map(({ to, icon: Icon, label }) => (
        <NavLink key={to} to={to} className={navLinkClass} onClick={() => setSidebarOpen(false)}>
          <Icon className="w-4 h-4 flex-shrink-0" />
          {label}
        </NavLink>
      ))}

      {isAdmin && (
        <>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-surface-400 px-3 mt-4 mb-2">
            Admin
          </p>
          {ADMIN_NAV.map(({ to, icon: Icon, label }) => (
            <NavLink key={to} to={to} className={navLinkClass} onClick={() => setSidebarOpen(false)}>
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
            </NavLink>
          ))}
        </>
      )}

      {/* Spacer */}
      <div className="flex-1" />

      {/* User card */}
      <div className="card p-3 mt-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-brand-100 flex items-center justify-center flex-shrink-0">
            <span className="font-display font-bold text-brand-700 text-sm">
              {user?.name?.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-surface-900 truncate">{user?.name}</p>
            <span className={isAdmin ? 'badge-admin' : 'badge-user'}>
              {isAdmin ? <Shield className="w-2.5 h-2.5" /> : null}
              {user?.role}
            </span>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="mt-3 w-full flex items-center justify-center gap-2 py-2 rounded-lg
                     text-sm text-surface-500 hover:text-red-600 hover:bg-red-50
                     transition-all duration-150 font-medium"
        >
          <LogOut className="w-4 h-4" />
          Sign out
        </button>
      </div>
    </aside>
  )

  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar */}
      <div className="hidden lg:flex flex-col h-screen sticky top-0">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="relative z-10 flex flex-col h-full animate-slide-down">
            <Sidebar />
          </div>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile topbar */}
        <header className="lg:hidden flex items-center gap-4 px-4 py-4 bg-white border-b border-surface-200">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg hover:bg-surface-100 transition-colors"
          >
            <Menu className="w-5 h-5 text-surface-600" />
          </button>
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-brand-600" />
            <span className="font-display font-bold text-surface-900">StudentHub</span>
          </div>
        </header>

        <main className="flex-1 px-4 py-8 lg:px-10 max-w-screen-xl w-full mx-auto animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
