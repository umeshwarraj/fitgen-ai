import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { Download, Calendar } from 'lucide-react'

const monthlyWorkouts = [
  { month: 'Feb', workouts: 14 }, { month: 'Mar', workouts: 18 }, { month: 'Apr', workouts: 16 },
  { month: 'May', workouts: 22 }, { month: 'Jun', workouts: 20 }, { month: 'Jul', workouts: 12 },
]

const weightTrend = [
  { month: 'Feb', weight: 82 }, { month: 'Mar', weight: 80.5 }, { month: 'Apr', weight: 79.2 },
  { month: 'May', weight: 78.1 }, { month: 'Jun', weight: 77.0 }, { month: 'Jul', weight: 76.3 },
]

const caloriesTrend = [
  { month: 'Feb', calories: 8200 }, { month: 'Mar', calories: 10500 }, { month: 'Apr', calories: 9800 },
  { month: 'May', calories: 13200 }, { month: 'Jun', calories: 12000 }, { month: 'Jul', calories: 7400 },
]

const workoutHistory = [
  { date: 'Jul 15', type: 'Chest Day', duration: '55 min', calories: 420, status: 'Completed' },
  { date: 'Jul 14', type: 'Cardio', duration: '30 min', calories: 310, status: 'Completed' },
  { date: 'Jul 12', type: 'Leg Day', duration: '65 min', calories: 510, status: 'Completed' },
  { date: 'Jul 10', type: 'Back & Biceps', duration: '60 min', calories: 460, status: 'Completed' },
  { date: 'Jul 8', type: 'HIIT', duration: '25 min', calories: 380, status: 'Completed' },
  { date: 'Jul 7', type: 'Shoulders', duration: '50 min', calories: 390, status: 'Skipped' },
]

const tooltipStyle = { backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: 8 }

export default function Reports() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Reports</h1>
          <p className="text-slate-400 text-sm mt-1">Your fitness journey at a glance</p>
        </div>
        <button className="btn-secondary flex items-center gap-2 text-sm">
          <Download size={16} /> Export PDF
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Workouts', value: '102', sub: 'All time' },
          { label: 'Total Calories', value: '61,100', sub: 'kcal burned' },
          { label: 'Weight Lost', value: '5.7 kg', sub: 'Since Feb 2025' },
          { label: 'Avg Workouts/Week', value: '4.2', sub: 'Last 3 months' },
        ].map(({ label, value, sub }) => (
          <div key={label} className="card text-center">
            <p className="text-2xl font-bold text-primary">{value}</p>
            <p className="text-sm font-medium mt-1">{label}</p>
            <p className="text-xs text-slate-500 mt-0.5">{sub}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Monthly Workouts */}
        <div className="card">
          <h2 className="font-semibold mb-4">Monthly Workouts</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlyWorkouts}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="workouts" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Weight Trend */}
        <div className="card">
          <h2 className="font-semibold mb-4">Weight Trend</h2>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={weightTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis domain={['dataMin - 1', 'dataMax + 1']} tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="weight" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Calories Burned */}
        <div className="card">
          <h2 className="font-semibold mb-4">Monthly Calories Burned</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={caloriesTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="calories" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Goal Progress */}
        <div className="card">
          <h2 className="font-semibold mb-4">Goal Progress</h2>
          <div className="space-y-4">
            {[
              { label: 'Weight Goal (76 kg)', current: 76.3, target: 76, pct: 95, color: 'bg-emerald-500' },
              { label: 'Monthly Workouts (20)', current: 12, target: 20, pct: 60, color: 'bg-primary' },
              { label: 'Daily Steps (10K)', current: 7240, target: 10000, pct: 72, color: 'bg-amber-500' },
              { label: 'Water Intake (3L)', current: 1.8, target: 3, pct: 60, color: 'bg-blue-500' },
            ].map(({ label, pct, color }) => (
              <div key={label}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-300">{label}</span>
                  <span className="text-slate-400">{pct}%</span>
                </div>
                <div className="w-full bg-dark rounded-full h-2">
                  <div className={`${color} h-2 rounded-full transition-all`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Workout History */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold flex items-center gap-2"><Calendar size={18} /> Workout History</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-slate-400 text-left border-b border-dark-border">
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Workout</th>
                <th className="pb-3 font-medium">Duration</th>
                <th className="pb-3 font-medium">Calories</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-border">
              {workoutHistory.map((w, i) => (
                <tr key={i} className="hover:bg-dark/50 transition-colors">
                  <td className="py-3 text-slate-400">{w.date}</td>
                  <td className="py-3 font-medium">{w.type}</td>
                  <td className="py-3 text-slate-400">{w.duration}</td>
                  <td className="py-3 text-slate-400">{w.calories} kcal</td>
                  <td className="py-3">
                    <span className={`badge ${w.status === 'Completed' ? 'text-emerald-400 bg-emerald-400/10' : 'text-red-400 bg-red-400/10'}`}>
                      {w.status}
                    </span>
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
