import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Brain, Loader2, Dumbbell, Clock, RefreshCw, Play, Timer } from 'lucide-react'
import WorkoutTimer from '../../components/ui/WorkoutTimer'
import YouTubeEmbed from '../../components/ui/YouTubeEmbed'

const videoMap = {
  'Bench Press':           'rT7DgCr-3pg',
  'Incline Dumbbell Press':'8iPEnn-ltC8',
  'Tricep Pushdowns':      'vB5OHsJ3EME',
  'Deadlift':              'op9kVnSso6Q',
  'Pull-ups':              'eGo4IYlbE5g',
  'Barbell Curls':         'ykJmrZ5v0Oo',
  'Squats':                'ultWZbUMPL8',
  'Leg Press':             'IZxyjW7MPJQ',
  'Romanian Deadlift':     'JCXUYuzwNrM',
  'Overhead Press':        '2yjwXTZQDDI',
  'Lateral Raises':        '3VcKaXpzqRo',
  'Plank':                 'pSHjTRCQxIw',
  'Light Walking':         'kVnyY17VS9Y',
  'Stretching':            'g_tea8ZNk5A',
}

const mockPlan = {
  summary: 'Based on your profile, here is a 5-day intermediate muscle-building plan.',
  tips: [
    'Progressive overload is key — increase weight by 2.5kg every 2 weeks.',
    'Ensure 7-9 hours of sleep for optimal recovery.',
    'Stay hydrated — drink at least 3L of water daily.',
  ],
  days: [
    { day: 'Monday',   focus: 'Chest & Triceps',      exercises: [{ name: 'Bench Press', sets: 4, reps: '8-10', rest: '90' }, { name: 'Incline Dumbbell Press', sets: 3, reps: '10-12', rest: '75' }, { name: 'Tricep Pushdowns', sets: 3, reps: '12-15', rest: '60' }] },
    { day: 'Tuesday',  focus: 'Back & Biceps',         exercises: [{ name: 'Deadlift', sets: 4, reps: '6-8', rest: '120' }, { name: 'Pull-ups', sets: 3, reps: '8-10', rest: '90' }, { name: 'Barbell Curls', sets: 3, reps: '10-12', rest: '60' }] },
    { day: 'Wednesday',focus: 'Rest / Active Recovery',exercises: [{ name: 'Light Walking', sets: 1, reps: '30 min', rest: '0' }, { name: 'Stretching', sets: 1, reps: '15 min', rest: '0' }] },
    { day: 'Thursday', focus: 'Legs',                  exercises: [{ name: 'Squats', sets: 4, reps: '8-10', rest: '120' }, { name: 'Leg Press', sets: 3, reps: '12-15', rest: '90' }, { name: 'Romanian Deadlift', sets: 3, reps: '10-12', rest: '90' }] },
    { day: 'Friday',   focus: 'Shoulders & Core',      exercises: [{ name: 'Overhead Press', sets: 4, reps: '8-10', rest: '90' }, { name: 'Lateral Raises', sets: 3, reps: '15', rest: '45' }, { name: 'Plank', sets: 3, reps: '60s', rest: '30' }] },
  ],
}

export default function AIGenerator() {
  const { register, handleSubmit } = useForm()
  const [loading, setLoading] = useState(false)
  const [plan, setPlan] = useState(null)
  const [timerEx, setTimerEx] = useState(null)
  const [videoEx, setVideoEx] = useState(null)

  const onSubmit = async () => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 2000))
    setPlan(mockPlan)
    setLoading(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
          <Brain size={22} className="text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">AI Workout Generator</h1>
          <p className="text-slate-400 text-sm">Get a personalized weekly workout plan</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="card lg:col-span-1">
          <h2 className="font-semibold mb-4">Your Profile</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            {[['Age', 'age', 'number', '25'], ['Height (cm)', 'height', 'number', '175'], ['Weight (kg)', 'weight', 'number', '75']].map(([label, name, type, ph]) => (
              <div key={name}>
                <label className="label">{label}</label>
                <input className="input" type={type} placeholder={ph} {...register(name, { required: true })} />
              </div>
            ))}
            <div>
              <label className="label">Gender</label>
              <select className="input" {...register('gender')}>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="label">Goal</label>
              <select className="input" {...register('goal')}>
                <option value="lose_weight">Lose Weight</option>
                <option value="build_muscle">Build Muscle</option>
                <option value="stay_fit">Stay Fit</option>
                <option value="improve_endurance">Improve Endurance</option>
              </select>
            </div>
            <div>
              <label className="label">Experience Level</label>
              <select className="input" {...register('experience')}>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <div>
              <label className="label">Available Equipment</label>
              <select className="input" {...register('equipment')}>
                <option value="full_gym">Full Gym</option>
                <option value="dumbbells">Dumbbells Only</option>
                <option value="bodyweight">Bodyweight Only</option>
                <option value="resistance_bands">Resistance Bands</option>
              </select>
            </div>
            <div>
              <label className="label">Workout Duration (min)</label>
              <select className="input" {...register('duration')}>
                <option value="30">30 minutes</option>
                <option value="45">45 minutes</option>
                <option value="60">60 minutes</option>
                <option value="90">90 minutes</option>
              </select>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3 flex items-center justify-center gap-2">
              {loading ? <><Loader2 size={18} className="animate-spin" /> Generating...</> : <><Brain size={18} /> Generate Plan</>}
            </button>
          </form>
        </div>

        {/* Output */}
        <div className="lg:col-span-2 space-y-4">
          {!plan && !loading && (
            <div className="card flex flex-col items-center justify-center py-16 text-center">
              <Dumbbell size={48} className="text-slate-600 mb-4" />
              <p className="text-slate-400">Fill in your details and click Generate Plan to get your personalized workout.</p>
            </div>
          )}
          {loading && (
            <div className="card flex flex-col items-center justify-center py-16">
              <Loader2 size={40} className="text-primary animate-spin mb-4" />
              <p className="text-slate-400">AI is crafting your perfect workout plan...</p>
            </div>
          )}
          {plan && !loading && (
            <>
              <div className="card bg-primary/10 border-primary/30">
                <p className="text-sm text-slate-300">{plan.summary}</p>
                <ul className="mt-3 space-y-1">
                  {plan.tips.map((tip, i) => (
                    <li key={i} className="text-xs text-slate-400 flex items-start gap-2">
                      <span className="text-primary mt-0.5">•</span>{tip}
                    </li>
                  ))}
                </ul>
              </div>

              {plan.days.map((d, i) => (
                <div key={i} className="card">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-semibold">{d.day}</h3>
                      <p className="text-slate-400 text-sm">{d.focus}</p>
                    </div>
                    <Clock size={16} className="text-slate-500" />
                  </div>
                  <div className="space-y-2">
                    {d.exercises.map((ex, j) => {
                      const vid = videoMap[ex.name]
                      return (
                        <div key={j} className="flex items-center justify-between bg-dark rounded-lg px-3 py-2.5 text-sm gap-3">
                          <span className="font-medium flex-1">{ex.name}</span>
                          <span className="text-slate-400 text-xs whitespace-nowrap">{ex.sets} × {ex.reps} · {ex.rest}s</span>
                          <div className="flex gap-1.5 flex-shrink-0">
                            {vid && (
                              <button onClick={() => setVideoEx({ ...ex, youtubeId: vid })}
                                className="w-7 h-7 rounded bg-red-600/20 hover:bg-red-600/40 flex items-center justify-center transition-colors"
                                title="Watch video">
                                <Play size={12} className="text-red-400 ml-0.5" fill="currentColor" />
                              </button>
                            )}
                            <button onClick={() => setTimerEx({ ...ex, muscles: d.focus })}
                              className="w-7 h-7 rounded bg-primary/20 hover:bg-primary/40 flex items-center justify-center transition-colors"
                              title="Start timer">
                              <Timer size={12} className="text-primary" />
                            </button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}

              <button onClick={() => setPlan(null)} className="btn-secondary w-full flex items-center justify-center gap-2">
                <RefreshCw size={16} /> Regenerate Plan
              </button>
            </>
          )}
        </div>
      </div>

      {/* Video Modal */}
      {videoEx && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4"
          onClick={() => setVideoEx(null)}>
          <div className="card max-w-xl w-full" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-lg">{videoEx.name}</h2>
              <button onClick={() => setVideoEx(null)} className="text-slate-400 hover:text-white text-2xl leading-none">×</button>
            </div>
            <YouTubeEmbed videoId={videoEx.youtubeId} title={videoEx.name} />
            <div className="flex gap-3 mt-4">
              <button onClick={() => { setVideoEx(null); setTimerEx(videoEx) }}
                className="btn-primary flex-1 flex items-center justify-center gap-2">
                <Timer size={16} /> Start Timer
              </button>
              <button onClick={() => setVideoEx(null)} className="btn-secondary px-5">Close</button>
            </div>
          </div>
        </div>
      )}

      {timerEx && <WorkoutTimer exercise={timerEx} onClose={() => setTimerEx(null)} />}
    </div>
  )
}
