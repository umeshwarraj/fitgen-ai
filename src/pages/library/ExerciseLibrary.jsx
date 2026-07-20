import { useState } from 'react'
import { Search, Filter, Play } from 'lucide-react'
import YouTubeEmbed from '../../components/ui/YouTubeEmbed'
import WorkoutTimer from '../../components/ui/WorkoutTimer'

const exercises = [
  // Strength
  { id: 1,  name: 'Bench Press',          muscle: 'Chest',     category: 'Strength', equipment: 'Barbell',       difficulty: 'Intermediate', sets: 4, reps: 10,    rest: '90',  youtubeId: 'rT7DgCr-3pg', description: 'Classic compound chest exercise targeting pectorals, anterior deltoids, and triceps.' },
  { id: 2,  name: 'Deadlift',             muscle: 'Back',      category: 'Strength', equipment: 'Barbell',       difficulty: 'Advanced',     sets: 4, reps: 6,     rest: '120', youtubeId: 'op9kVnSso6Q', description: 'King of all lifts. Works the entire posterior chain including glutes, hamstrings, and lower back.' },
  { id: 3,  name: 'Squat',               muscle: 'Legs',      category: 'Strength', equipment: 'Barbell',       difficulty: 'Intermediate', sets: 4, reps: 12,    rest: '90',  youtubeId: 'ultWZbUMPL8', description: 'Fundamental lower body movement targeting quads, glutes, and hamstrings.' },
  { id: 4,  name: 'Pull-up',             muscle: 'Back',      category: 'Strength', equipment: 'Pull-up Bar',   difficulty: 'Intermediate', sets: 3, reps: 8,     rest: '60',  youtubeId: 'eGo4IYlbE5g', description: 'Bodyweight exercise for building lat width and bicep strength.' },
  { id: 5,  name: 'Overhead Press',      muscle: 'Shoulders', category: 'Strength', equipment: 'Barbell',       difficulty: 'Intermediate', sets: 4, reps: 8,     rest: '90',  youtubeId: '2yjwXTZQDDI', description: 'Vertical pressing movement for shoulder strength and mass.' },
  { id: 6,  name: 'Bicep Curl',          muscle: 'Arms',      category: 'Strength', equipment: 'Dumbbells',     difficulty: 'Beginner',     sets: 3, reps: 15,    rest: '45',  youtubeId: 'ykJmrZ5v0Oo', description: 'Isolation exercise for bicep development and arm definition.' },
  { id: 7,  name: 'Tricep Dip',          muscle: 'Arms',      category: 'Strength', equipment: 'Parallel Bars', difficulty: 'Intermediate', sets: 3, reps: 12,    rest: '60',  youtubeId: '2z8JmcrW-As', description: 'Compound movement targeting triceps and lower chest.' },
  { id: 8,  name: 'Leg Press',           muscle: 'Legs',      category: 'Strength', equipment: 'Machine',       difficulty: 'Beginner',     sets: 4, reps: 15,    rest: '60',  youtubeId: 'IZxyjW7MPJQ', description: 'Machine-based quad and glute exercise, great for beginners.' },
  { id: 9,  name: 'Lateral Raise',       muscle: 'Shoulders', category: 'Strength', equipment: 'Dumbbells',     difficulty: 'Beginner',     sets: 3, reps: 15,    rest: '45',  youtubeId: '3VcKaXpzqRo', description: 'Isolation exercise for medial deltoid development.' },
  { id: 10, name: 'Cable Row',           muscle: 'Back',      category: 'Strength', equipment: 'Cable Machine', difficulty: 'Beginner',     sets: 3, reps: 12,    rest: '60',  youtubeId: 'GZbfZ033f74', description: 'Horizontal pulling movement for mid-back thickness.' },
  { id: 11, name: 'Burpee',             muscle: 'Full Body',  category: 'Cardio',   equipment: 'None',          difficulty: 'Advanced',     sets: 5, reps: 20,    rest: '30',  youtubeId: 'dZgVxmf6jkA', description: 'High-intensity full body exercise combining squat, push-up, and jump.' },
  { id: 12, name: 'Plank',              muscle: 'Core',       category: 'Strength', equipment: 'None',          difficulty: 'Beginner',     sets: 3, reps: '60s', rest: '30',  youtubeId: 'pSHjTRCQxIw', description: 'Isometric core exercise for building stability and endurance.' },
  { id: 13, name: 'Romanian Deadlift',  muscle: 'Legs',       category: 'Strength', equipment: 'Barbell',       difficulty: 'Intermediate', sets: 3, reps: 12,    rest: '75',  youtubeId: 'JCXUYuzwNrM', description: 'Hip hinge movement targeting hamstrings and glutes.' },
  { id: 14, name: 'Incline DB Press',   muscle: 'Chest',      category: 'Strength', equipment: 'Dumbbells',     difficulty: 'Intermediate', sets: 3, reps: 12,    rest: '75',  youtubeId: '8iPEnn-ltC8', description: 'Upper chest focused pressing movement for a full chest development.' },
  { id: 15, name: 'Face Pull',          muscle: 'Shoulders',  category: 'Strength', equipment: 'Cable Machine', difficulty: 'Beginner',     sets: 3, reps: 15,    rest: '45',  youtubeId: 'rep-qVOkqgk', description: 'Rear delt and rotator cuff exercise for shoulder health and posture.' },

  // Yoga
  { id: 16, name: 'Downward Dog',        muscle: 'Full Body', category: 'Yoga', equipment: 'Yoga Mat', difficulty: 'Beginner',     sets: 3, reps: '60s', rest: '15', youtubeId: 'j7rKKpwdXNE', description: 'Foundational yoga pose that stretches hamstrings, calves and shoulders while strengthening arms and legs.' },
  { id: 17, name: 'Warrior I',           muscle: 'Legs',      category: 'Yoga', equipment: 'Yoga Mat', difficulty: 'Beginner',     sets: 2, reps: '45s', rest: '15', youtubeId: 'sTANio_2E0Q', description: 'Standing pose that builds strength in legs and core while opening the chest and hip flexors.' },
  { id: 18, name: 'Warrior II',          muscle: 'Legs',      category: 'Yoga', equipment: 'Yoga Mat', difficulty: 'Beginner',     sets: 2, reps: '45s', rest: '15', youtubeId: 'wdln9qWYloU', description: 'Powerful standing pose that strengthens legs, opens hips and chest, and improves balance and focus.' },
  { id: 19, name: 'Tree Pose',           muscle: 'Core',      category: 'Yoga', equipment: 'Yoga Mat', difficulty: 'Beginner',     sets: 3, reps: '30s', rest: '10', youtubeId: '9kOCY0KNByw', description: 'Balancing pose that improves focus, stability, and strengthens ankles, calves, and core muscles.' },
  { id: 20, name: "Child's Pose",        muscle: 'Back',      category: 'Yoga', equipment: 'Yoga Mat', difficulty: 'Beginner',     sets: 3, reps: '60s', rest: '10', youtubeId: '4pKly2JojMw', description: 'Restorative resting pose that gently stretches the lower back, hips, thighs, and ankles.' },
  { id: 21, name: 'Cobra Pose',          muscle: 'Back',      category: 'Yoga', equipment: 'Yoga Mat', difficulty: 'Beginner',     sets: 3, reps: '30s', rest: '15', youtubeId: '2MJGg-dUKh0', description: 'Backbend that strengthens the spine, opens the chest, and stretches the abdomen and shoulders.' },
  { id: 22, name: 'Bridge Pose',         muscle: 'Legs',      category: 'Yoga', equipment: 'Yoga Mat', difficulty: 'Beginner',     sets: 3, reps: '45s', rest: '15', youtubeId: 'g_tea8ZNk5A', description: 'Supine backbend that strengthens glutes, hamstrings, and lower back while opening the chest.' },
  { id: 23, name: 'Pigeon Pose',         muscle: 'Legs',      category: 'Yoga', equipment: 'Yoga Mat', difficulty: 'Intermediate', sets: 2, reps: '60s', rest: '15', youtubeId: '149Iac5fmoE', description: 'Deep hip opener targeting the hip flexors, piriformis, and glutes — excellent for runners.' },
  { id: 24, name: 'Seated Forward Fold', muscle: 'Back',      category: 'Yoga', equipment: 'Yoga Mat', difficulty: 'Beginner',     sets: 3, reps: '45s', rest: '10', youtubeId: 'VaoV1PrYft4', description: 'Seated stretch that lengthens the entire back body — hamstrings, spine, and calves.' },
  { id: 25, name: 'Boat Pose',           muscle: 'Core',      category: 'Yoga', equipment: 'Yoga Mat', difficulty: 'Intermediate', sets: 3, reps: '30s', rest: '20', youtubeId: 'hJbRpHZr_d0', description: 'Core-strengthening pose targeting abs, hip flexors, and spine while improving balance.' },
  { id: 26, name: 'Camel Pose',          muscle: 'Back',      category: 'Yoga', equipment: 'Yoga Mat', difficulty: 'Intermediate', sets: 2, reps: '30s', rest: '20', youtubeId: 'UBMk30rjy0o', description: 'Deep backbend that opens the chest, stretches hip flexors, and strengthens the back muscles.' },
  { id: 27, name: 'Crow Pose',           muscle: 'Core',      category: 'Yoga', equipment: 'Yoga Mat', difficulty: 'Advanced',     sets: 3, reps: '20s', rest: '30', youtubeId: '3p8EBPVZ2Iw', description: 'Arm balance pose that builds wrist, arm, and core strength while improving focus and balance.' },
]

const categories = ['All', 'Yoga', 'Strength', 'Cardio']
const muscles    = ['All', 'Chest', 'Back', 'Legs', 'Arms', 'Shoulders', 'Core', 'Full Body']
const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced']

const diffColor = {
  Beginner:     'text-emerald-400 bg-emerald-400/10',
  Intermediate: 'text-amber-400 bg-amber-400/10',
  Advanced:     'text-red-400 bg-red-400/10',
}

const categoryColor = {
  Yoga:     'text-purple-400 bg-purple-400/10',
  Strength: 'text-primary bg-primary/10',
  Cardio:   'text-orange-400 bg-orange-400/10',
}

export default function ExerciseLibrary() {
  const [search, setSearch]   = useState('')
  const [cat, setCat]         = useState('All')
  const [muscle, setMuscle]   = useState('All')
  const [diff, setDiff]       = useState('All')
  const [selected, setSelected] = useState(null)
  const [timerEx, setTimerEx]   = useState(null)

  const filtered = exercises.filter(e =>
    e.name.toLowerCase().includes(search.toLowerCase()) &&
    (cat    === 'All' || e.category   === cat) &&
    (muscle === 'All' || e.muscle     === muscle) &&
    (diff   === 'All' || e.difficulty === diff)
  )

  const yogaCount = exercises.filter(e => e.category === 'Yoga').length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Exercise Library</h1>
        <p className="text-slate-400 text-sm mt-1">
          {exercises.length} exercises · {yogaCount} yoga poses · all with video tutorials
        </p>
      </div>

      {/* Category quick-tabs */}
      <div className="flex gap-2 flex-wrap">
        {categories.map(c => (
          <button key={c} onClick={() => setCat(c)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors
              ${cat === c ? 'bg-primary text-white' : 'bg-dark-card border border-dark-border text-slate-400 hover:text-white'}`}>
            {c === 'Yoga' ? '🧘 Yoga' : c === 'Strength' ? '💪 Strength' : c === 'Cardio' ? '🏃 Cardio' : 'All'}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input className="input pl-9" placeholder="Search exercises..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="flex gap-2">
            <select className="input w-auto" value={muscle} onChange={e => setMuscle(e.target.value)}>
              {muscles.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
            <select className="input w-auto" value={diff} onChange={e => setDiff(e.target.value)}>
              {difficulties.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Yoga spotlight banner */}
      {cat === 'Yoga' && (
        <div className="card bg-purple-500/10 border-purple-500/30">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🧘</span>
            <div>
              <h2 className="font-bold text-purple-300">Yoga Collection</h2>
              <p className="text-slate-400 text-sm">{yogaCount} poses from beginner to advanced · improve flexibility, balance & mindfulness</p>
            </div>
          </div>
        </div>
      )}

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map(ex => (
          <div key={ex.id} className="card hover:border-primary/40 transition-colors overflow-hidden p-0">
            {/* Thumbnail */}
            <div className="relative cursor-pointer group" style={{ aspectRatio: '16/9' }}
              onClick={() => setSelected(ex)}>
              <img
                src={`https://img.youtube.com/vi/${ex.youtubeId}/hqdefault.jpg`}
                alt={ex.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-red-600 group-hover:bg-red-500 flex items-center justify-center shadow-xl transition-all group-hover:scale-110">
                  <Play size={20} className="text-white ml-1" fill="white" />
                </div>
              </div>
              <div className="absolute top-2 left-2 flex gap-1.5">
                <span className={`badge ${diffColor[ex.difficulty]}`}>{ex.difficulty}</span>
              </div>
              <div className="absolute top-2 right-2">
                <span className={`badge ${categoryColor[ex.category] || 'text-slate-400 bg-dark'}`}>{ex.category}</span>
              </div>
            </div>

            <div className="p-4">
              <h3 className="font-semibold mb-1">{ex.name}</h3>
              <p className="text-slate-400 text-xs mb-3 leading-relaxed">{ex.description}</p>
              <div className="flex gap-2 flex-wrap mb-3">
                <span className="badge bg-primary/10 text-primary">{ex.muscle}</span>
                <span className="badge bg-dark text-slate-400 border border-dark-border">{ex.equipment}</span>
                <span className="badge bg-dark text-slate-400 border border-dark-border">{ex.sets}×{ex.reps}</span>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setSelected(ex)}
                  className="btn-secondary flex-1 text-sm py-2 flex items-center justify-center gap-1.5">
                  <Play size={13} className="text-red-400" /> Watch Video
                </button>
                <button onClick={() => setTimerEx(ex)}
                  className="btn-primary flex-1 text-sm py-2 flex items-center justify-center gap-1.5">
                  Start Timer
                </button>
              </div>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="col-span-3 text-center py-16 text-slate-500">
            <Filter size={36} className="mx-auto mb-3 opacity-40" />
            <p>No exercises match your filters.</p>
          </div>
        )}
      </div>

      {/* Video Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelected(null)}>
          <div className="card max-w-2xl w-full my-4" onClick={e => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold">{selected.name}</h2>
                <p className="text-slate-400 text-sm">{selected.category} · {selected.muscle} · {selected.equipment}</p>
              </div>
              <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-white text-2xl leading-none ml-4">×</button>
            </div>

            <YouTubeEmbed videoId={selected.youtubeId} title={selected.name} />

            <div className="mt-4 grid grid-cols-3 gap-3">
              {[['Sets', selected.sets], ['Hold / Reps', selected.reps], ['Rest', `${selected.rest}s`]].map(([l, v]) => (
                <div key={l} className="bg-dark rounded-lg p-3 text-center">
                  <p className="text-xl font-bold text-primary">{v}</p>
                  <p className="text-xs text-slate-400">{l}</p>
                </div>
              ))}
            </div>

            <p className="text-slate-300 text-sm mt-4 leading-relaxed bg-dark rounded-lg p-3">{selected.description}</p>

            <div className="flex gap-3 mt-4">
              <button onClick={() => { setSelected(null); setTimerEx(selected) }}
                className="btn-primary flex-1 py-3">
                Start Timer
              </button>
              <button onClick={() => setSelected(null)} className="btn-secondary px-5">Close</button>
            </div>
          </div>
        </div>
      )}

      {timerEx && <WorkoutTimer exercise={timerEx} onClose={() => setTimerEx(null)} />}
    </div>
  )
}
