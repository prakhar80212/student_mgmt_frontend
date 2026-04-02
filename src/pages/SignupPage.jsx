import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { GraduationCap, Mail, Lock, User, Eye, EyeOff, ArrowRight, Shield } from 'lucide-react'
import toast from 'react-hot-toast'

export default function SignupPage() {
  const { signup } = useAuth()
  const navigate   = useNavigate()

  const [form,    setForm]    = useState({ name: '', email: '', password: '', role: 'user' })
  const [show,    setShow]    = useState(false)
  const [loading, setLoading] = useState(false)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters.')
      return
    }
    setLoading(true)
    try {
      const user = await signup(form.name, form.email, form.password, form.role)
      toast.success(`Account created! Welcome, ${user.name}.`)
      navigate('/dashboard')
    } catch (err) {
      toast.error(err?.response?.data?.detail || 'Signup failed. Try a different email.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md animate-slide-up">
        {/* Header */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-surface-900 text-xl">StudentHub</span>
        </div>

        <h2 className="font-display font-bold text-surface-900 text-3xl mb-1">Create account</h2>
        <p className="text-surface-500 text-sm mb-8">Join the platform in seconds.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1.5">Full name</label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
              <input type="text" value={form.name} onChange={set('name')} required
                     placeholder="Jane Doe" className="input-field pl-10" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1.5">Email</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
              <input type="email" value={form.email} onChange={set('email')} required
                     placeholder="jane@example.com" className="input-field pl-10" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
              <input type={show ? 'text' : 'password'} value={form.password} onChange={set('password')} required
                     placeholder="Min. 6 characters" className="input-field pl-10 pr-10" />
              <button type="button" onClick={() => setShow(!show)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600">
                {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Role selector */}
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-2">Account type</label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: 'user',  label: 'Normal User', desc: 'View student records',         icon: User   },
                { value: 'admin', label: 'Admin',        desc: 'View & edit student records', icon: Shield },
              ].map(({ value, label, desc, icon: Icon }) => (
                <label key={value}
                       className={`cursor-pointer rounded-xl border p-3.5 transition-all duration-150 ${
                         form.role === value
                           ? 'border-brand-400 bg-brand-50 ring-1 ring-brand-400/30'
                           : 'border-surface-200 hover:border-surface-300'
                       }`}>
                  <input type="radio" name="role" value={value}
                         checked={form.role === value} onChange={set('role')} className="sr-only" />
                  <Icon className={`w-4 h-4 mb-2 ${form.role === value ? 'text-brand-600' : 'text-surface-400'}`} />
                  <p className={`text-sm font-semibold ${form.role === value ? 'text-brand-700' : 'text-surface-700'}`}>{label}</p>
                  <p className="text-xs text-surface-500 mt-0.5">{desc}</p>
                </label>
              ))}
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full justify-center mt-2">
            {loading
              ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              : <ArrowRight className="w-4 h-4" />}
            {loading ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-surface-500">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-600 font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
