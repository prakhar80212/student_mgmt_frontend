import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { studentsAPI, usersAPI } from '../api'
import { GraduationCap, Users, BookOpen, TrendingUp, Shield, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function StatCard({ icon: Icon, label, value, sub, color }) {
  return (
    <div className="card p-5 flex items-start gap-4 animate-slide-up">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div>
        <p className="text-2xl font-display font-bold text-surface-900">{value ?? '—'}</p>
        <p className="text-sm font-medium text-surface-700">{label}</p>
        {sub && <p className="text-xs text-surface-400 mt-0.5">{sub}</p>}
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const { user, isAdmin } = useAuth()
  const [students, setStudents] = useState([])
  const [users,    setUsers]    = useState([])
  const [loading,  setLoading]  = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [sRes] = await Promise.all([studentsAPI.list()])
        setStudents(sRes.data)
        if (isAdmin) {
          const uRes = await usersAPI.list()
          setUsers(uRes.data)
        }
      } catch { /* handled globally */ }
      finally { setLoading(false) }
    }
    fetchData()
  }, [isAdmin])

  const avgGPA = students.length
    ? (students.reduce((s, st) => s + st.gpa, 0) / students.length).toFixed(2)
    : null

  const departments = [...new Set(students.map((s) => s.department))].length

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-display font-bold text-surface-900 text-3xl">
          Good {greeting()}, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p className="text-surface-500 text-sm mt-1">
          Here's a snapshot of the current academic data.
        </p>
      </div>

      {/* Role badge */}
      <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium ${
        isAdmin
          ? 'bg-brand-50 border-brand-200 text-brand-700'
          : 'bg-emerald-50 border-emerald-200 text-emerald-700'
      }`}>
        <Shield className="w-4 h-4" />
        {isAdmin ? 'Admin — full read & write access' : 'Normal User — read-only access'}
      </div>

      {/* Stats */}
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="card p-5 h-24 animate-pulse bg-surface-100" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={GraduationCap} label="Total Students" value={students.length}
                    sub="Enrolled this term" color="bg-brand-600" />
          <StatCard icon={BookOpen}      label="Departments"    value={departments}
                    sub="Active faculties"  color="bg-violet-500" />
          <StatCard icon={TrendingUp}    label="Average GPA"    value={avgGPA}
                    sub="Across all students" color="bg-emerald-500" />
          {isAdmin && (
            <StatCard icon={Users} label="Registered Users" value={users.length}
                      sub="Portal accounts" color="bg-amber-500" />
          )}
        </div>
      )}

      {/* Recent students preview */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-semibold text-surface-900 text-lg">Recent Students</h2>
          <Link to="/students" className="flex items-center gap-1 text-brand-600 text-sm font-medium hover:underline">
            View all <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="card overflow-hidden">
          {loading ? (
            <div className="p-6 space-y-3">
              {[...Array(3)].map((_, i) => <div key={i} className="h-10 bg-surface-100 rounded-lg animate-pulse" />)}
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead className="bg-surface-50 border-b border-surface-200">
                <tr>
                  {['Name', 'Roll No.', 'Department', 'GPA'].map((h) => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-surface-500">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100">
                {students.slice(0, 5).map((s) => (
                  <tr key={s.id} className="hover:bg-surface-50 transition-colors">
                    <td className="px-5 py-3.5 font-medium text-surface-900">{s.name}</td>
                    <td className="px-5 py-3.5 text-surface-500 font-mono text-xs">{s.roll_number}</td>
                    <td className="px-5 py-3.5 text-surface-600">{s.department}</td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-block px-2 py-0.5 rounded-md text-xs font-semibold ${
                        s.gpa >= 9 ? 'bg-emerald-100 text-emerald-700'
                        : s.gpa >= 7 ? 'bg-brand-100 text-brand-700'
                        : 'bg-amber-100 text-amber-700'
                      }`}>{s.gpa}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'morning'
  if (h < 17) return 'afternoon'
  return 'evening'
}
