import { useState } from 'react'
import { Flame, Droplets, Footprints, Scale, CheckCircle2, ChevronRight, Timer, Play } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import StatCard from '../../components/ui/StatCard'
import WorkoutTimer from '../../components/ui/WorkoutTimer'
import { Link } from 'react-router-dom'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

const weightData = [
  { day: 'Mon', weight: 78 }, { day: 'Tue', weight: 77.5 }, { day: 'Wed', weight: 77.8 },
  { day: 'Thu', weight: 77.2 }, { day: 'Fri', weight: 76.9 }, { day: 'Sat', weight: 76.5 }, { day: 'Sun', weight: 76.3 },
]

const initialWorkout = [
  { name: 'Bench Press',          sets: 4, reps: 10, rest: '90', muscles: 'Pectorals, Triceps', youtubeId: 'rT7DgCr-3pg', done: false },
  { name: 'Incline Dumbbell Press', sets: 3, reps: 12, rest: '75', muscles: 'Upper Chest',       youtubeId: '8iPEnn-ltC8', done: false },
  { name: 'Cable Flyes',           sets: 3, reps: 15, rest: '60', muscles: 'Chest',              youtubeId: 'Iwe6AmxVf7o', done: false },
  { name: 'Push-ups',              sets: 3, reps: 20, rest: '45', muscles: 'Chest, Triceps',     youtubeId: '_l3ySVKYVJ8', done: false },
]

const calendarDays = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  worked: [1,3,5,7,8,10,12,14,15,17,19,21,22,24,26,28].includes(i + 1),
}))

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

export default function Dashboard() {
  const { user } = useAuth()
  const [workout, setWorkout] = useState(initialWorkout)
  const [timerEx, setTimerEx] = useState(null)

  const toggle = (i) => setWorkout(w => w.map((ex, idx) => idx === i ? { ...ex, done: !ex.done } : ex))
  const completed = workout.filter(e => e.done).length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{getGreeting()}, {user?.name?.split(' ')[0]} 👋</h1>
        <p className="text-slate-400 text-sm mt-1">Here's your fitness summary for today</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Flame}     label="Calories Burned" value="420"   unit="kcal"  trend="↑ 12% vs yesterday" />
        <StatCard icon={Droplets}  label="Water Intake"    value="1.8"   unit="L"     color="text-blue-400" />
        <StatCard icon={Footprints} label="Steps"          value="7,240" unit="steps" color="text-emerald-400" trend="72% of goal" />
        <StatCard icon={Scale}     label="Weight"          value="76.3"  unit="kg"    color="text-amber-400" trend="↓ 1.7kg this week" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Today's Workout — interactive */}
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="font-bold text-lg">Today's Workout</h2>
              <p className="text-slate-400 text-sm">Chest Day · {completed}/{workout.length} done</p>
            </div>
            <Link to="/workouts" className="text-primary text-sm hover:text-primary-light flex items-center gap-1">
              View all <ChevronRight size={14} />
            </Link>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-dark rounded-full h-2 mb-4">
            <div className="bg-primary h-2 rounded-full transition-all duration-500"
              style={{ width: `${(completed / workout.length) * 100}%` }} />
          </div>

          <div className="space-y-2">
            {workout.map((ex, i) => (
              <div key={i}
                className={`flex items-center gap-3 p-3 rounded-lg border transition-all
                  ${ex.done ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-dark border-dark-border'}`}>
                <button onClick={() => toggle(i)} className="flex-shrink-0">
                  <CheckCircle2 size={20}
                    className={`transition-colors ${ex.done ? 'text-emerald-400' : 'text-slate-600 hover:text-slate-400'}`} />
                </button>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium ${ex.done ? 'line-through text-slate-500' : ''}`}>{ex.name}</p>
                  <p className="text-xs text-slate-500">{ex.sets} sets × {ex.reps} reps · {ex.rest}s rest</p>
                </div>
                {!ex.done && (
                  <button onClick={() => setTimerEx(ex)}
                    className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
                    title="Start Timer">
                    <Timer size={14} className="text-primary" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {completed === workout.length && (
            <div className="mt-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-lg px-4 py-3 text-sm text-center font-medium">
              🎉 Workout Complete! Great job today!
            </div>
          )}
        </div>

        {/* Weight Progress Chart */}
        <div className="card">
          <h2 className="font-bold text-lg mb-1">Weight Progress</h2>
          <p className="text-slate-400 text-sm mb-4">This week</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={weightData}>
              <defs>
                <linearGradient id="wGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis domain={['dataMin - 1', 'dataMax + 1']} tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: 8 }} />
              <Area type="monotone" dataKey="weight" stroke="#6366f1" fill="url(#wGrad)" strokeWidth={2} dot={{ fill: '#6366f1', r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Workout Calendar */}
      <div className="card">
        <h2 className="font-bold text-lg mb-4">Workout Calendar — July 2025</h2>
        <div className="grid grid-cols-10 gap-2">
          {calendarDays.map(({ day, worked }) => (
            <div key={day}
              className={`aspect-square rounded-lg flex items-center justify-center text-xs font-medium transition-colors
                ${worked ? 'bg-primary text-white' : 'bg-dark text-slate-500 border border-dark-border'}`}>
              {day}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-4 mt-4 text-xs text-slate-400">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-primary inline-block" /> Workout done</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-dark border border-dark-border inline-block" /> Rest day</span>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { to: '/ai-generator', label: 'AI Workout Plan', emoji: '🤖', color: 'border-primary/30 hover:border-primary' },
          { to: '/diet-planner', label: 'Diet Planner',    emoji: '🥗', color: 'border-emerald-500/30 hover:border-emerald-500' },
          { to: '/ai-coach',     label: 'Ask AI Coach',   emoji: '💬', color: 'border-blue-500/30 hover:border-blue-500' },
          { to: '/challenges',   label: 'Challenges',     emoji: '🏆', color: 'border-amber-500/30 hover:border-amber-500' },
        ].map(({ to, label, emoji, color }) => (
          <Link key={to} to={to}
            className={`card text-center py-4 border transition-colors ${color} hover:bg-dark-border/30`}>
            <span className="text-2xl block mb-1">{emoji}</span>
            <span className="text-sm font-medium text-slate-300">{label}</span>
          </Link>
        ))}
      </div>

      {timerEx && <WorkoutTimer exercise={timerEx} onClose={() => setTimerEx(null)} />}
    </div>
  )
}
