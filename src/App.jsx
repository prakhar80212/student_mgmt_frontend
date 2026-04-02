import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Layout        from './components/Layout'
import LoginPage     from './pages/LoginPage'
import SignupPage    from './pages/SignupPage'
import DashboardPage from './pages/DashboardPage'
import StudentsPage  from './pages/StudentsPage'
import UsersPage     from './pages/UsersPage'
import ScraperPage   from './pages/ScraperPage'
import NotFoundPage  from './pages/NotFoundPage'

function PrivateRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <PageSpinner />
  return user ? children : <Navigate to="/login" replace />
}

function AdminRoute({ children }) {
  const { user, isAdmin, loading } = useAuth()
  if (loading) return <PageSpinner />
  if (!user)    return <Navigate to="/login"     replace />
  if (!isAdmin) return <Navigate to="/dashboard" replace />
  return children
}

function GuestRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <PageSpinner />
  return user ? <Navigate to="/dashboard" replace /> : children
}

function PageSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <span className="w-8 h-8 rounded-full border-2 border-brand-200 border-t-brand-600 animate-spin" />
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public */}
        <Route path="/login"  element={<GuestRoute><LoginPage  /></GuestRoute>} />
        <Route path="/signup" element={<GuestRoute><SignupPage /></GuestRoute>} />

        {/* Protected */}
        <Route element={<PrivateRoute><Layout /></PrivateRoute>}>
          <Route index             element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/students"  element={<StudentsPage  />} />
          <Route path="/scraper"   element={<ScraperPage   />} />
          <Route path="/users"     element={<AdminRoute><UsersPage /></AdminRoute>} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AuthProvider>
  )
}
