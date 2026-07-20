import { useState } from 'react'
import { Droplets, Plus, Minus } from 'lucide-react'

const DAILY_GOAL = 3000 // ml

const presets = [150, 250, 350, 500]

export default function WaterTracker() {
  const [intake, setIntake] = useState(1800)
  const [log, setLog] = useState([
    { time: '7:00 AM', amount: 250 },
    { time: '9:30 AM', amount: 350 },
    { time: '12:00 PM', amount: 500 },
    { time: '3:00 PM', amount: 350 },
    { time: '5:30 PM', amount: 350 },
  ])
  const [custom, setCustom] = useState('')

  const addWater = (amount) => {
    const ml = parseInt(amount)
    if (!ml || ml <= 0) return
    setIntake(p => Math.min(p + ml, DAILY_GOAL * 1.5))
    const now = new Date()
    setLog(p => [...p, { time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), amount: ml }])
    setCustom('')
  }

  const pct = Math.min((intake / DAILY_GOAL) * 100, 100)
  const remaining = Math.max(DAILY_GOAL - intake, 0)

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold">Water Tracker</h1>
        <p className="text-slate-400 text-sm mt-1">Daily goal: {(DAILY_GOAL / 1000).toFixed(1)}L</p>
      </div>

      {/* Main Progress */}
      <div className="card text-center">
        <div className="relative w-40 h-40 mx-auto mb-6">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="50" fill="none" stroke="#1e293b" strokeWidth="10" />
            <circle cx="60" cy="60" r="50" fill="none" stroke="#3b82f6" strokeWidth="10"
              strokeDasharray={`${2 * Math.PI * 50}`}
              strokeDashoffset={`${2 * Math.PI * 50 * (1 - pct / 100)}`}
              strokeLinecap="round" className="transition-all duration-500" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <Droplets size={24} className="text-blue-400 mb-1" />
            <p className="text-2xl font-bold">{(intake / 1000).toFixed(1)}L</p>
            <p className="text-xs text-slate-400">{Math.round(pct)}%</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-dark rounded-xl p-3">
            <p className="text-xl font-bold text-blue-400">{intake}</p>
            <p className="text-xs text-slate-400">Consumed (ml)</p>
          </div>
          <div className="bg-dark rounded-xl p-3">
            <p className="text-xl font-bold text-slate-300">{remaining}</p>
            <p className="text-xs text-slate-400">Remaining (ml)</p>
          </div>
          <div className="bg-dark rounded-xl p-3">
            <p className="text-xl font-bold text-emerald-400">{DAILY_GOAL}</p>
            <p className="text-xs text-slate-400">Goal (ml)</p>
          </div>
        </div>

        {/* Quick Add */}
        <div className="flex gap-2 justify-center flex-wrap mb-4">
          {presets.map(ml => (
            <button key={ml} onClick={() => addWater(ml)}
              className="btn-secondary flex items-center gap-1 text-sm">
              <Plus size={14} /> {ml}ml
            </button>
          ))}
        </div>

        <div className="flex gap-2 max-w-xs mx-auto">
          <input className="input text-center" type="number" placeholder="Custom ml" value={custom} onChange={e => setCustom(e.target.value)} />
          <button onClick={() => addWater(custom)} className="btn-primary px-4">Add</button>
        </div>

        {pct >= 100 && (
          <div className="mt-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-lg px-4 py-3 text-sm">
            🎉 Daily goal achieved! Great job staying hydrated!
          </div>
        )}
      </div>

      {/* Log */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold">Today's Log</h2>
          <button onClick={() => { setIntake(0); setLog([]) }} className="text-xs text-slate-500 hover:text-red-400 transition-colors">Reset</button>
        </div>
        {log.length === 0 ? (
          <p className="text-slate-500 text-sm text-center py-4">No entries yet. Start logging!</p>
        ) : (
          <div className="space-y-2">
            {log.slice().reverse().map((entry, i) => (
              <div key={i} className="flex items-center justify-between bg-dark rounded-lg px-4 py-3">
                <span className="text-slate-400 text-sm">{entry.time}</span>
                <span className="text-blue-400 font-semibold text-sm">+{entry.amount} ml</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
