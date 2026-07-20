import { useState } from 'react'
import { Trophy, Star, Users, CheckCircle2, Lock } from 'lucide-react'

const challenges = [
  { id: 1, title: '30-Day Push-Up Challenge', desc: 'Complete push-ups every day for 30 days. Start at 10 and increase by 5 each week.', duration: '30 days', participants: 1240, progress: 18, total: 30, joined: true, category: 'Strength' },
  { id: 2, title: '10K Steps Challenge', desc: 'Walk 10,000 steps every day for 2 weeks.', duration: '14 days', participants: 3420, progress: 9, total: 14, joined: true, category: 'Cardio' },
  { id: 3, title: 'Monthly Fitness Challenge', desc: 'Complete 20 workouts in a single month.', duration: '30 days', participants: 890, progress: 12, total: 20, joined: true, category: 'General' },
  { id: 4, title: '7-Day Plank Challenge', desc: 'Hold a plank for increasing durations each day.', duration: '7 days', participants: 2100, progress: 0, total: 7, joined: false, category: 'Core' },
  { id: 5, title: '21-Day Yoga Journey', desc: 'Practice yoga for at least 20 minutes daily.', duration: '21 days', participants: 670, progress: 0, total: 21, joined: false, category: 'Flexibility' },
]

const leaderboard = [
  { rank: 1, name: 'Sarah M.', points: 2840, badge: '🥇' },
  { rank: 2, name: 'James K.', points: 2650, badge: '🥈' },
  { rank: 3, name: 'Priya S.', points: 2410, badge: '🥉' },
  { rank: 4, name: 'Alex J.', points: 2200, badge: '⭐' },
  { rank: 5, name: 'Mike T.', points: 1980, badge: '⭐' },
]

const badges = [
  { name: 'First Workout', icon: '🏋️', earned: true },
  { name: '7-Day Streak', icon: '🔥', earned: true },
  { name: '30-Day Warrior', icon: '⚔️', earned: true },
  { name: 'Step Master', icon: '👟', earned: false },
  { name: 'Iron Will', icon: '💪', earned: false },
  { name: 'Nutrition Pro', icon: '🥗', earned: false },
]

const catColor = { Strength: 'text-red-400 bg-red-400/10', Cardio: 'text-amber-400 bg-amber-400/10', General: 'text-primary bg-primary/10', Core: 'text-emerald-400 bg-emerald-400/10', Flexibility: 'text-purple-400 bg-purple-400/10' }

export default function Challenges() {
  const [joined, setJoined] = useState(challenges.filter(c => c.joined).map(c => c.id))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Challenges</h1>
        <p className="text-slate-400 text-sm mt-1">Push your limits and earn rewards</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="font-semibold text-lg">Active & Available Challenges</h2>
          {challenges.map(c => {
            const isJoined = joined.includes(c.id)
            const pct = (c.progress / c.total) * 100
            return (
              <div key={c.id} className="card">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold">{c.title}</h3>
                      <span className={`badge ${catColor[c.category]}`}>{c.category}</span>
                    </div>
                    <p className="text-slate-400 text-sm">{c.desc}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-500 my-3">
                  <span className="flex items-center gap-1"><Trophy size={12} /> {c.duration}</span>
                  <span className="flex items-center gap-1"><Users size={12} /> {c.participants.toLocaleString()} participants</span>
                </div>
                {isJoined && (
                  <div className="mb-3">
                    <div className="flex justify-between text-xs text-slate-400 mb-1">
                      <span>Progress</span>
                      <span>{c.progress}/{c.total} days</span>
                    </div>
                    <div className="w-full bg-dark rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full transition-all" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                )}
                <button
                  onClick={() => setJoined(p => isJoined ? p.filter(id => id !== c.id) : [...p, c.id])}
                  className={isJoined ? 'btn-secondary text-sm flex items-center gap-2' : 'btn-primary text-sm flex items-center gap-2'}>
                  {isJoined ? <><CheckCircle2 size={14} /> Joined</> : <><Star size={14} /> Join Challenge</>}
                </button>
              </div>
            )
          })}
        </div>

        <div className="space-y-6">
          {/* Leaderboard */}
          <div className="card">
            <h2 className="font-semibold mb-4 flex items-center gap-2"><Trophy size={18} className="text-accent" /> Leaderboard</h2>
            <div className="space-y-2">
              {leaderboard.map(({ rank, name, points, badge }) => (
                <div key={rank} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg ${name === 'Alex J.' ? 'bg-primary/10 border border-primary/30' : 'bg-dark'}`}>
                  <span className="text-lg">{badge}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{name}</p>
                    <p className="text-xs text-slate-400">{points.toLocaleString()} pts</p>
                  </div>
                  <span className="text-xs text-slate-500">#{rank}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Badges */}
          <div className="card">
            <h2 className="font-semibold mb-4">Your Badges</h2>
            <div className="grid grid-cols-3 gap-3">
              {badges.map(({ name, icon, earned }) => (
                <div key={name} className={`flex flex-col items-center gap-1 p-3 rounded-xl text-center
                  ${earned ? 'bg-dark border border-dark-border' : 'bg-dark opacity-40'}`}>
                  <span className="text-2xl">{earned ? icon : '🔒'}</span>
                  <p className="text-xs text-slate-400 leading-tight">{name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
