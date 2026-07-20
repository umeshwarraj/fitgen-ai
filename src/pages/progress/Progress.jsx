import { useState } from 'react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { Plus, TrendingDown } from 'lucide-react'

const weightHistory = [
  { date: 'Jun 1', weight: 80 }, { date: 'Jun 8', weight: 79.2 }, { date: 'Jun 15', weight: 78.5 },
  { date: 'Jun 22', weight: 77.8 }, { date: 'Jul 1', weight: 77.1 }, { date: 'Jul 8', weight: 76.5 }, { date: 'Jul 15', weight: 76.3 },
]

const caloriesData = [
  { day: 'Mon', burned: 420 }, { day: 'Tue', burned: 380 }, { day: 'Wed', burned: 0 },
  { day: 'Thu', burned: 510 }, { day: 'Fri', burned: 460 }, { day: 'Sat', burned: 320 }, { day: 'Sun', burned: 0 },
]

const completionData = [
  { week: 'W1', pct: 80 }, { week: 'W2', pct: 60 }, { week: 'W3', pct: 100 }, { week: 'W4', pct: 75 },
]

const tooltipStyle = { backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: 8 }

export default function Progress() {
  const [showForm, setShowForm] = useState(false)
  const [weight, setWeight] = useState('')
  const [bodyFat, setBodyFat] = useState('')

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Progress Tracker</h1>
          <p className="text-slate-400 text-sm mt-1">Monitor your fitness journey</p>
        </div>
        <button onClick={() => setShowForm(s => !s)} className="btn-primary flex items-center gap-2">
          <Plus size={16} /> Log Progress
        </button>
      </div>

      {showForm && (
        <div className="card border-primary/30">
          <h2 className="font-semibold mb-4">Log Today's Progress</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Weight (kg)</label>
              <input className="input" type="number" step="0.1" placeholder="76.3" value={weight} onChange={e => setWeight(e.target.value)} />
            </div>
            <div>
              <label className="label">Body Fat % (optional)</label>
              <input className="input" type="number" step="0.1" placeholder="18.5" value={bodyFat} onChange={e => setBodyFat(e.target.value)} />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button className="btn-primary" onClick={() => setShowForm(false)}>Save Entry</button>
            <button className="btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Starting Weight', value: '80 kg', sub: 'Jun 1, 2025' },
          { label: 'Current Weight', value: '76.3 kg', sub: 'Today' },
          { label: 'Total Lost', value: '3.7 kg', sub: '↓ 4.6%', color: 'text-emerald-400' },
          { label: 'Workouts Done', value: '24', sub: 'This month' },
        ].map(({ label, value, sub, color }) => (
          <div key={label} className="card text-center">
            <p className="text-slate-400 text-xs mb-1">{label}</p>
            <p className={`text-2xl font-bold ${color || 'text-white'}`}>{value}</p>
            <p className="text-xs text-slate-500 mt-1">{sub}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Weight Chart */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <TrendingDown size={18} className="text-emerald-400" />
            <h2 className="font-semibold">Weight Over Time</h2>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={weightHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={['dataMin - 1', 'dataMax + 1']} tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="weight" stroke="#6366f1" strokeWidth={2} dot={{ fill: '#6366f1', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Calories Burned */}
        <div className="card">
          <h2 className="font-semibold mb-4">Calories Burned This Week</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={caloriesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="day" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="burned" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Workout Completion */}
        <div className="card">
          <h2 className="font-semibold mb-4">Monthly Workout Completion</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={completionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="week" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}%`, 'Completion']} />
              <Bar dataKey="pct" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Logs */}
        <div className="card">
          <h2 className="font-semibold mb-4">Recent Logs</h2>
          <div className="space-y-2">
            {weightHistory.slice().reverse().map((entry, i) => (
              <div key={i} className="flex items-center justify-between bg-dark rounded-lg px-4 py-3 text-sm">
                <span className="text-slate-400">{entry.date}</span>
                <span className="font-semibold">{entry.weight} kg</span>
                {i > 0 && (
                  <span className={`text-xs ${weightHistory.slice().reverse()[i].weight < weightHistory.slice().reverse()[i - 1].weight ? 'text-emerald-400' : 'text-red-400'}`}>
                    {(weightHistory.slice().reverse()[i].weight - weightHistory.slice().reverse()[i - 1].weight).toFixed(1)} kg
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
