import { useEffect, useState } from 'react'
import { usersAPI } from '../api'
import { Shield, User, Mail, Calendar } from 'lucide-react'
import toast from 'react-hot-toast'

export default function UsersPage() {
  const [users,   setUsers]   = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    usersAPI.list()
      .then(({ data }) => setUsers(data))
      .catch(() => toast.error('Failed to load users'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-bold text-surface-900 text-3xl">All Users</h1>
        <p className="text-surface-500 text-sm mt-1">
          {users.length} registered account{users.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="card overflow-hidden">
        {loading ? (
          <div className="p-8 space-y-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-16 bg-surface-100 rounded-lg animate-pulse" />
            ))}
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-surface-50 border-b border-surface-200">
              <tr>
                {['User', 'Email', 'Role', 'Joined'].map((h) => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-surface-500">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-100">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-surface-50 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        u.role === 'admin' ? 'bg-brand-100' : 'bg-emerald-50'
                      }`}>
                        <span className={`font-display font-bold text-sm ${
                          u.role === 'admin' ? 'text-brand-700' : 'text-emerald-700'
                        }`}>
                          {u.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <span className="font-medium text-surface-900">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-surface-500">
                    <div className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 flex-shrink-0 text-surface-400" />
                      {u.email}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={u.role === 'admin' ? 'badge-admin' : 'badge-user'}>
                      {u.role === 'admin' ? <Shield className="w-2.5 h-2.5" /> : <User className="w-2.5 h-2.5" />}
                      {u.role}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-surface-500 text-xs">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-surface-400" />
                      {new Date(u.created_at).toLocaleDateString('en-IN', {
                        day: 'numeric', month: 'short', year: 'numeric'
                      })}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
