import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from 'recharts'

const userGrowth = [
  { month: 'Feb', users: 120 }, { month: 'Mar', users: 210 }, { month: 'Apr', users: 340 },
  { month: 'May', users: 520 }, { month: 'Jun', users: 780 }, { month: 'Jul', users: 1050 },
]

const workoutsPerDay = [
  { day: 'Mon', count: 142 }, { day: 'Tue', count: 128 }, { day: 'Wed', count: 95 },
  { day: 'Thu', count: 156 }, { day: 'Fri', count: 134 }, { day: 'Sat', count: 88 }, { day: 'Sun', count: 72 },
]

const goalDist = [
  { name: 'Lose Weight', value: 42 }, { name: 'Build Muscle', value: 35 },
  { name: 'Stay Fit', value: 15 }, { name: 'Endurance', value: 8 },
]

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444']
const tooltipStyle = { backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: 8 }

export default function AdminAnalytics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Platform Analytics</h1>
        <p className="text-slate-400 text-sm mt-1">Overview of FitGen AI platform metrics</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Users', value: '1,050', change: '+35% this month', color: 'text-primary' },
          { label: 'Active Today', value: '284', change: '27% of users', color: 'text-emerald-400' },
          { label: 'Workouts Today', value: '815', change: '+12% vs yesterday', color: 'text-accent' },
          { label: 'AI Chats Today', value: '1,240', change: 'Avg 4.4 per user', color: 'text-blue-400' },
        ].map(({ label, value, change, color }) => (
          <div key={label} className="card">
            <p className="text-slate-400 text-xs mb-1">{label}</p>
            <p className={`text-2xl font-bold ${color}`}>{value}</p>
            <p className="text-xs text-slate-500 mt-1">{change}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="font-semibold mb-4">User Growth</h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={userGrowth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="users" stroke="#6366f1" strokeWidth={2} dot={{ fill: '#6366f1', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2 className="font-semibold mb-4">Workouts Per Day (This Week)</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={workoutsPerDay}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="day" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="count" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2 className="font-semibold mb-4">User Goals Distribution</h2>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width={180} height={180}>
              <PieChart>
                <Pie data={goalDist} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
                  {goalDist.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2">
              {goalDist.map((g, i) => (
                <div key={g.name} className="flex items-center gap-2 text-sm">
                  <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-slate-300">{g.name}</span>
                  <span className="text-slate-500 ml-auto">{g.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="font-semibold mb-4">Top Features Used</h2>
          <div className="space-y-3">
            {[
              { feature: 'AI Coach', usage: 88 }, { feature: 'Workout Tracker', usage: 76 },
              { feature: 'AI Generator', usage: 64 }, { feature: 'Diet Planner', usage: 52 },
              { feature: 'Progress Tracker', usage: 48 },
            ].map(({ feature, usage }) => (
              <div key={feature}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-300">{feature}</span>
                  <span className="text-slate-400">{usage}%</span>
                </div>
                <div className="w-full bg-dark rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: `${usage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
