import { useState } from 'react'
import { Search, UserX, Shield, User } from 'lucide-react'

const users = [
  { id: 1, name: 'Alex Johnson', email: 'alex@example.com', role: 'user', joined: 'Jun 1, 2025', workouts: 24, status: 'Active' },
  { id: 2, name: 'Sarah Miller', email: 'sarah@example.com', role: 'user', joined: 'May 15, 2025', workouts: 38, status: 'Active' },
  { id: 3, name: 'James Kim', email: 'james@example.com', role: 'user', joined: 'Apr 20, 2025', workouts: 52, status: 'Active' },
  { id: 4, name: 'Priya Sharma', email: 'priya@example.com', role: 'user', joined: 'Mar 10, 2025', workouts: 61, status: 'Active' },
  { id: 5, name: 'Mike Torres', email: 'mike@example.com', role: 'user', joined: 'Jul 1, 2025', workouts: 8, status: 'Inactive' },
  { id: 6, name: 'Admin User', email: 'admin@fitgen.com', role: 'admin', joined: 'Jan 1, 2025', workouts: 0, status: 'Active' },
]

export default function AdminUsers() {
  const [search, setSearch] = useState('')
  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Manage Users</h1>
        <p className="text-slate-400 text-sm mt-1">{users.length} total users</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[['Total Users', users.length, 'text-primary'], ['Active', users.filter(u => u.status === 'Active').length, 'text-emerald-400'], ['Admins', users.filter(u => u.role === 'admin').length, 'text-accent']].map(([l, v, c]) => (
          <div key={l} className="card text-center">
            <p className={`text-3xl font-bold ${c}`}>{v}</p>
            <p className="text-slate-400 text-sm mt-1">{l}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="relative mb-4">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input className="input pl-9" placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-slate-400 text-left border-b border-dark-border">
                <th className="pb-3 font-medium">User</th>
                <th className="pb-3 font-medium">Role</th>
                <th className="pb-3 font-medium">Joined</th>
                <th className="pb-3 font-medium">Workouts</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-border">
              {filtered.map(u => (
                <tr key={u.id} className="hover:bg-dark/50 transition-colors">
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-xs font-bold">
                        {u.name[0]}
                      </div>
                      <div>
                        <p className="font-medium">{u.name}</p>
                        <p className="text-slate-500 text-xs">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3">
                    <span className={`badge ${u.role === 'admin' ? 'text-accent bg-accent/10' : 'text-slate-400 bg-dark border border-dark-border'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="py-3 text-slate-400">{u.joined}</td>
                  <td className="py-3 text-slate-400">{u.workouts}</td>
                  <td className="py-3">
                    <span className={`badge ${u.status === 'Active' ? 'text-emerald-400 bg-emerald-400/10' : 'text-slate-500 bg-dark border border-dark-border'}`}>
                      {u.status}
                    </span>
                  </td>
                  <td className="py-3">
                    <div className="flex gap-2">
                      <button className="text-slate-400 hover:text-primary transition-colors" title="Toggle Role">
                        <Shield size={16} />
                      </button>
                      <button className="text-slate-400 hover:text-red-400 transition-colors" title="Remove User">
                        <UserX size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
