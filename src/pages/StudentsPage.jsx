import { useEffect, useState, useCallback } from 'react'
import { studentsAPI } from '../api'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import {
  Search, Plus, Pencil, Trash2, X, Check, GraduationCap,
  ChevronUp, ChevronDown, BookOpen
} from 'lucide-react'

const FIELDS = [
  { key: 'name',        label: 'Full Name',   type: 'text',   required: true  },
  { key: 'email',       label: 'Email',        type: 'email',  required: true  },
  { key: 'roll_number', label: 'Roll Number',  type: 'text',   required: true  },
  { key: 'department',  label: 'Department',   type: 'text',   required: true  },
  { key: 'semester',    label: 'Semester',     type: 'number', required: true  },
  { key: 'gpa',         label: 'GPA',          type: 'number', required: true  },
  { key: 'phone',       label: 'Phone',        type: 'text',   required: false },
  { key: 'address',     label: 'Address',      type: 'text',   required: false },
]

const EMPTY = { name:'', email:'', roll_number:'', department:'', semester:'', gpa:'', phone:'', address:'' }

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-card-xl w-full max-w-lg p-6 animate-slide-up max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-display font-bold text-surface-900 text-lg">{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-surface-100 transition-colors">
            <X className="w-4 h-4 text-surface-500" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

function StudentForm({ initial = EMPTY, onSubmit, onCancel, submitLabel }) {
  const [form,    setForm]    = useState(initial)
  const [loading, setLoading] = useState(false)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await onSubmit(form)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        {FIELDS.map(({ key, label, type, required }) => (
          <div key={key} className={key === 'address' ? 'col-span-2' : ''}>
            <label className="block text-xs font-semibold text-surface-600 mb-1.5 uppercase tracking-wide">
              {label}{required && <span className="text-red-400 ml-0.5">*</span>}
            </label>
            <input
              type={type}
              value={form[key]}
              onChange={set(key)}
              required={required}
              step={type === 'number' ? '0.01' : undefined}
              className="input-field"
            />
          </div>
        ))}
      </div>
      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center">
          {loading ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Check className="w-4 h-4" />}
          {loading ? 'Saving…' : submitLabel}
        </button>
        <button type="button" onClick={onCancel} className="btn-secondary">Cancel</button>
      </div>
    </form>
  )
}

export default function StudentsPage() {
  const { isAdmin } = useAuth()

  const [students, setStudents] = useState([])
  const [loading,  setLoading]  = useState(true)
  const [query,    setQuery]    = useState('')
  const [sort,     setSort]     = useState({ key: 'name', dir: 'asc' })
  const [modal,    setModal]    = useState(null)   // null | 'create' | { student }

  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true)
      const { data } = await studentsAPI.list()
      setStudents(data)
    } catch { toast.error('Failed to load students') }
    finally  { setLoading(false) }
  }, [])

  useEffect(() => { fetchStudents() }, [fetchStudents])

  const filtered = students
    .filter((s) =>
      [s.name, s.email, s.roll_number, s.department].some((v) =>
        v?.toLowerCase().includes(query.toLowerCase())
      )
    )
    .sort((a, b) => {
      const av = a[sort.key], bv = b[sort.key]
      return sort.dir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1)
    })

  const toggleSort = (key) =>
    setSort((s) => ({ key, dir: s.key === key && s.dir === 'asc' ? 'desc' : 'asc' }))

  const SortIcon = ({ col }) => {
    if (sort.key !== col) return <ChevronUp className="w-3 h-3 opacity-0 group-hover:opacity-40" />
    return sort.dir === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
  }

  const handleCreate = async (form) => {
    try {
      await studentsAPI.create({ ...form, semester: Number(form.semester), gpa: Number(form.gpa) })
      toast.success('Student added!')
      setModal(null)
      fetchStudents()
    } catch (err) {
      toast.error(err?.response?.data?.detail || 'Failed to create student')
    }
  }

  const handleUpdate = async (form) => {
    try {
      await studentsAPI.update(modal.student.id, { ...form, semester: Number(form.semester), gpa: Number(form.gpa) })
      toast.success('Student updated!')
      setModal(null)
      fetchStudents()
    } catch (err) {
      toast.error(err?.response?.data?.detail || 'Failed to update student')
    }
  }

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete ${name}? This cannot be undone.`)) return
    try {
      await studentsAPI.delete(id)
      toast.success('Student removed')
      fetchStudents()
    } catch { toast.error('Failed to delete student') }
  }

  const COLS = ['name', 'roll_number', 'department', 'semester', 'gpa']
  const COL_LABELS = { name: 'Name', roll_number: 'Roll No.', department: 'Department', semester: 'Sem.', gpa: 'GPA' }

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="font-display font-bold text-surface-900 text-3xl">Students</h1>
            <p className="text-surface-500 text-sm mt-1">
              {students.length} student{students.length !== 1 ? 's' : ''} registered
              {!isAdmin && ' · Read-only view'}
            </p>
          </div>
          {isAdmin && (
            <button onClick={() => setModal('create')} className="btn-primary">
              <Plus className="w-4 h-4" /> Add Student
            </button>
          )}
        </div>

        {/* Search */}
        <div className="relative max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search students…"
            className="input-field pl-10 w-full"
          />
          {query && (
            <button onClick={() => setQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Table */}
        <div className="card overflow-x-auto">
          {loading ? (
            <div className="p-8 space-y-3">
              {[...Array(5)].map((_, i) => <div key={i} className="h-12 bg-surface-100 rounded-lg animate-pulse" />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-surface-400">
              <GraduationCap className="w-10 h-10 mb-3 opacity-40" />
              <p className="font-medium">No students found</p>
              <p className="text-sm mt-1">{query ? 'Try a different search term.' : 'Add students to get started.'}</p>
            </div>
          ) : (
            <table className="w-full text-sm min-w-[700px]">
              <thead className="bg-surface-50 border-b border-surface-200">
                <tr>
                  {COLS.map((col) => (
                    <th key={col}
                        onClick={() => toggleSort(col)}
                        className="group text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider
                                   text-surface-500 cursor-pointer hover:text-surface-900 select-none">
                      <div className="flex items-center gap-1">
                        {COL_LABELS[col]}
                        <SortIcon col={col} />
                      </div>
                    </th>
                  ))}
                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-surface-500 text-right">
                    Contact
                  </th>
                  {isAdmin && (
                    <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-surface-500 text-right">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100">
                {filtered.map((s) => (
                  <tr key={s.id} className="hover:bg-surface-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-brand-100 flex items-center justify-center flex-shrink-0">
                          <span className="text-brand-700 text-xs font-bold font-display">
                            {s.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-surface-900">{s.name}</p>
                          <p className="text-xs text-surface-400 truncate max-w-[160px]">{s.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-surface-500">{s.roll_number}</td>
                    <td className="px-5 py-4 text-surface-600">{s.department}</td>
                    <td className="px-5 py-4 text-surface-600">Sem {s.semester}</td>
                    <td className="px-5 py-4">
                      <span className={`inline-block px-2 py-0.5 rounded-md text-xs font-semibold ${
                        s.gpa >= 9 ? 'bg-emerald-100 text-emerald-700'
                        : s.gpa >= 7 ? 'bg-brand-100 text-brand-700'
                        : 'bg-amber-100 text-amber-700'
                      }`}>
                        {s.gpa.toFixed(1)}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-surface-500 text-xs text-right">
                      {s.phone || '—'}
                    </td>
                    {isAdmin && (
                      <td className="px-5 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setModal({ student: s })}
                            className="p-1.5 rounded-lg hover:bg-brand-50 hover:text-brand-600 text-surface-400 transition-colors"
                            title="Edit"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(s.id, s.name)}
                            className="p-1.5 rounded-lg hover:bg-red-50 hover:text-red-600 text-surface-400 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <p className="text-xs text-surface-400 text-right">
          Showing {filtered.length} of {students.length} records
        </p>
      </div>

      {/* Create modal */}
      {modal === 'create' && (
        <Modal title="Add New Student" onClose={() => setModal(null)}>
          <StudentForm onSubmit={handleCreate} onCancel={() => setModal(null)} submitLabel="Add Student" />
        </Modal>
      )}

      {/* Edit modal */}
      {modal?.student && (
        <Modal title="Edit Student" onClose={() => setModal(null)}>
          <StudentForm
            initial={modal.student}
            onSubmit={handleUpdate}
            onCancel={() => setModal(null)}
            submitLabel="Save Changes"
          />
        </Modal>
      )}
    </>
  )
}
