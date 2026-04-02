import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { GraduationCap, Mail, Lock, Eye, EyeOff, ArrowRight, UserX } from 'lucide-react'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate  = useNavigate()

  const [form,      setForm]      = useState({ email: '', password: '' })
  const [show,      setShow]      = useState(false)
  const [loading,   setLoading]   = useState(false)
  const [noAccount, setNoAccount] = useState(false)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const fillDemo = (role) => {
    if (role === 'admin') setForm({ email: 'admin@demo.com', password: 'Admin@123' })
    else                  setForm({ email: 'user@demo.com',  password: 'User@123'  })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setNoAccount(false)
    setLoading(true)
    try {
      const user = await login(form.email, form.password)
      toast.success(`Welcome back, ${user.name}!`)
      navigate('/dashboard')
    } catch (err) {
      if (err?.response?.status === 404) {
        setNoAccount(true)
      } else {
        toast.error(err?.response?.data?.detail || 'Login failed. Check your credentials.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left panel – decorative */}
      <div className="hidden lg:flex flex-col justify-between w-[480px] flex-shrink-0 bg-brand-600 px-12 py-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
             style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, #fff 0%, transparent 50%), radial-gradient(circle at 20% 80%, #fff 0%, transparent 50%)' }} />
        <div className="relative">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="font-display font-bold text-white text-xl">StudentHub</span>
          </div>
        </div>
        <div className="relative space-y-6">
          <h1 className="font-display font-extrabold text-white text-4xl leading-tight">
            Manage students<br />with confidence.
          </h1>
          <p className="text-brand-100 text-base leading-relaxed">
            A secure, role-based portal for academic teams. Admins control data; viewers get clean, instant access.
          </p>
          <div className="flex gap-6">
            {[['5+', 'Students'], ['2', 'Roles'], ['JWT', 'Auth']].map(([val, lbl]) => (
              <div key={lbl}>
                <p className="font-display font-bold text-white text-2xl">{val}</p>
                <p className="text-brand-200 text-sm">{lbl}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="relative text-brand-300 text-sm">© 2026 StudentHub. All rights reserved.</p>
      </div>

      {/* Right panel – form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md animate-slide-up">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <GraduationCap className="w-6 h-6 text-brand-600" />
            <span className="font-display font-bold text-surface-900 text-lg">StudentHub</span>
          </div>

          <h2 className="font-display font-bold text-surface-900 text-3xl mb-1">Sign in</h2>
          <p className="text-surface-500 text-sm mb-8">Enter your credentials to access the portal.</p>

          {noAccount && (
            <div className="flex items-start gap-3 mb-6 p-4 rounded-xl border border-red-200 bg-red-50">
              <UserX className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-red-700">Account does not exist</p>
                <p className="text-xs text-red-500 mt-0.5">
                  No account found for <span className="font-medium">{form.email}</span>.{' '}
                  <Link to="/signup" className="underline hover:text-red-700">Create one?</Link>
                </p>
              </div>
            </div>
          )}

          {/* Quick fill */}
          <div className="flex gap-2 mb-6">
            <button onClick={() => fillDemo('admin')}
                    className="flex-1 py-2 rounded-lg border border-brand-200 bg-brand-50 text-brand-700 text-xs font-medium hover:bg-brand-100 transition-colors">
              Fill Admin demo
            </button>
            <button onClick={() => fillDemo('user')}
                    className="flex-1 py-2 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700 text-xs font-medium hover:bg-emerald-100 transition-colors">
              Fill User demo
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-surface-700 mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
                <input
                  type="email"
                  value={form.email}
                  onChange={set('email')}
                  required
                  placeholder="you@example.com"
                  className="input-field pl-10"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-surface-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
                <input
                  type={show ? 'text' : 'password'}
                  value={form.password}
                  onChange={set('password')}
                  required
                  placeholder="••••••••"
                  className="input-field pl-10 pr-10"
                />
                <button type="button" onClick={() => setShow(!show)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600">
                  {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full justify-center mt-2">
              {loading ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                       : <ArrowRight className="w-4 h-4" />}
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-surface-500">
            No account?{' '}
            <Link to="/signup" className="text-brand-600 font-medium hover:underline">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
