import { Menu, Bell } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export default function Navbar({ setOpen }) {
  const { user } = useAuth()
  return (
    <header className="h-16 bg-dark-card border-b border-dark-border flex items-center justify-between px-4 lg:px-6 sticky top-0 z-10">
      <button onClick={() => setOpen(o => !o)} className="lg:hidden text-slate-400 hover:text-white">
        <Menu size={22} />
      </button>
      <div className="hidden lg:block" />
      <div className="flex items-center gap-3">
        <button className="relative text-slate-400 hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full text-xs flex items-center justify-center">3</span>
        </button>
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-sm font-bold">
          {user?.name?.[0]?.toUpperCase() || 'U'}
        </div>
      </div>
    </header>
  )
}
