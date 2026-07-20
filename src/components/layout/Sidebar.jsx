import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  LayoutDashboard, Dumbbell, Brain, Salad, TrendingUp, BookOpen,
  Droplets, Moon, MessageCircle, Trophy, BarChart3, Users, LogOut, Zap, Settings
} from 'lucide-react'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/workouts', icon: Dumbbell, label: 'Workouts' },
  { to: '/ai-generator', icon: Brain, label: 'AI Generator' },
  { to: '/diet-planner', icon: Salad, label: 'Diet Planner' },
  { to: '/progress', icon: TrendingUp, label: 'Progress' },
  { to: '/library', icon: BookOpen, label: 'Exercise Library' },
  { to: '/water-tracker', icon: Droplets, label: 'Water Tracker' },
  { to: '/sleep-tracker', icon: Moon, label: 'Sleep Tracker' },
  { to: '/ai-coach', icon: MessageCircle, label: 'AI Coach' },
  { to: '/challenges', icon: Trophy, label: 'Challenges' },
  { to: '/reports', icon: BarChart3, label: 'Reports' },
]

const adminItems = [
  { to: '/admin/users', icon: Users, label: 'Manage Users' },
  { to: '/admin/exercises', icon: Dumbbell, label: 'Manage Exercises' },
  { to: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
]

export default function Sidebar({ open, setOpen }) {
  const { user, logout, isAdmin } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/50 z-20 lg:hidden" onClick={() => setOpen(false)} />
      )}
      <aside className={`fixed top-0 left-0 h-full w-64 bg-dark-card border-r border-dark-border z-30 flex flex-col transition-transform duration-300
        ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="flex items-center gap-2 px-5 py-5 border-b border-dark-border">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Zap size={18} className="text-white" />
          </div>
          <span className="text-xl font-bold text-white">FitGen <span className="text-primary">AI</span></span>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                ${isActive ? 'bg-primary text-white' : 'text-slate-400 hover:text-white hover:bg-dark-border'}`
              }>
              <Icon size={18} />
              {label}
            </NavLink>
          ))}

          {isAdmin && (
            <>
              <div className="pt-4 pb-1 px-3">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Admin</span>
              </div>
              {adminItems.map(({ to, icon: Icon, label }) => (
                <NavLink key={to} to={to} onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                    ${isActive ? 'bg-primary text-white' : 'text-slate-400 hover:text-white hover:bg-dark-border'}`
                  }>
                  <Icon size={18} />
                  {label}
                </NavLink>
              ))}
            </>
          )}
        </nav>

        <div className="p-4 border-t border-dark-border">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-sm font-bold">
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">{user?.name || 'User'}</p>
              <p className="text-xs text-slate-400 truncate">{user?.email}</p>
            </div>
          </div>
          <button onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-red-400 transition-colors w-full px-2 py-1.5 rounded-lg hover:bg-dark-border">
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>
    </>
  )
}
