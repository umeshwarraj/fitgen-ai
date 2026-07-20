import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import { Moon, Sun, Plus } from 'lucide-react'

const weekData = [
  { day: 'Mon', hours: 7.5 }, { day: 'Tue', hours: 6.0 }, { day: 'Wed', hours: 8.0 },
  { day: 'Thu', hours: 5.5 }, { day: 'Fri', hours: 7.0 }, { day: 'Sat', hours: 9.0 }, { day: 'Sun', hours: 7.5 },
]

const avg = (weekData.reduce((s, d) => s + d.hours, 0) / weekData.length).toFixed(1)

const getQuality = (h) => {
  if (h >= 8) return { label: 'Excellent', color: 'text-emerald-400' }
  if (h >= 7) return { label: 'Good', color: 'text-blue-400' }
  if (h >= 6) return { label: 'Fair', color: 'text-amber-400' }
  return { label: 'Poor', color: 'text-red-400' }
}

const recommendations = [
  'Maintain a consistent sleep schedule, even on weekends.',
  'Avoid screens 1 hour before bedtime.',
  'Keep your bedroom cool (16–19°C) for optimal sleep.',
  'Avoid caffeine after 2 PM.',
  'Try 10 minutes of meditation before bed.',
]

export default function SleepTracker() {
  const [showForm, setShowForm] = useState(false)
  const [bedtime, setBedtime] = useState('22:30')
  const [wakeup, setWakeup] = useState('06:30')

  const calcHours = () => {
    const [bh, bm] = bedtime.split(':').map(Number)
    const [wh, wm] = wakeup.split(':').map(Number)
    let diff = (wh * 60 + wm) - (bh * 60 + bm)
    if (diff < 0) diff += 24 * 60
    return (diff / 60).toFixed(1)
  }

  const hours = parseFloat(calcHours())
  const quality = getQuality(hours)

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Sleep Tracker</h1>
          <p className="text-slate-400 text-sm mt-1">Track and improve your sleep quality</p>
        </div>
        <button onClick={() => setShowForm(s => !s)} className="btn-primary flex items-center gap-2">
          <Plus size={16} /> Log Sleep
        </button>
      </div>

      {showForm && (
        <div className="card border-primary/30">
          <h2 className="font-semibold mb-4">Log Last Night's Sleep</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="label flex items-center gap-2"><Moon size={14} /> Bedtime</label>
              <input className="input" type="time" value={bedtime} onChange={e => setBedtime(e.target.value)} />
            </div>
            <div>
              <label className="label flex items-center gap-2"><Sun size={14} /> Wake Up</label>
              <input className="input" type="time" value={wakeup} onChange={e => setWakeup(e.target.value)} />
            </div>
          </div>
          <div className="bg-dark rounded-xl p-4 mb-4 flex items-center justify-between">
            <span className="text-slate-400 text-sm">Duration</span>
            <div className="text-right">
              <span className="text-2xl font-bold">{calcHours()}h</span>
              <span className={`ml-2 text-sm font-medium ${quality.color}`}>{quality.label}</span>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="btn-primary" onClick={() => setShowForm(false)}>Save Entry</button>
            <button className="btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Avg This Week', value: `${avg}h`, color: 'text-primary' },
          { label: 'Best Night', value: '9.0h', color: 'text-emerald-400' },
          { label: 'Worst Night', value: '5.5h', color: 'text-red-400' },
        ].map(({ label, value, color }) => (
          <div key={label} className="card text-center">
            <p className={`text-2xl font-bold ${color}`}>{value}</p>
            <p className="text-xs text-slate-400 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Weekly Chart */}
      <div className="card">
        <h2 className="font-semibold mb-4">Weekly Sleep Trends</h2>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={weekData}>
            <XAxis dataKey="day" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 10]} tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
              formatter={(v) => [`${v}h`, 'Sleep']} />
            <ReferenceLine y={8} stroke="#6366f1" strokeDasharray="4 4" label={{ value: 'Goal 8h', fill: '#6366f1', fontSize: 11 }} />
            <Bar dataKey="hours" radius={[4, 4, 0, 0]}
              fill="#6366f1"
              label={false} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Recommendations */}
      <div className="card">
        <h2 className="font-semibold mb-4">Sleep Recommendations</h2>
        <ul className="space-y-3">
          {recommendations.map((rec, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
              <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">{i + 1}</span>
              {rec}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
