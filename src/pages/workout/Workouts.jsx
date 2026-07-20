import { useState } from 'react'
import { Play, Clock, Zap, Target, Film, Timer } from 'lucide-react'
import WorkoutTimer from '../../components/ui/WorkoutTimer'
import YouTubeEmbed from '../../components/ui/YouTubeEmbed'

const categories = ['All', 'Chest', 'Back', 'Legs', 'Arms', 'Shoulders', 'Cardio', 'Yoga', 'HIIT']

const workouts = [
  // Strength
  { id: 1,  name: 'Bench Press',          category: 'Chest',     difficulty: 'Intermediate', equipment: 'Barbell',        muscles: 'Pectorals, Triceps',             sets: 4, reps: 10,    rest: '90',  youtubeId: 'rT7DgCr-3pg', instructions: 'Lie flat on bench, grip bar slightly wider than shoulder width, lower to chest and press up explosively.' },
  { id: 2,  name: 'Pull-ups',             category: 'Back',      difficulty: 'Intermediate', equipment: 'Pull-up Bar',    muscles: 'Lats, Biceps',                   sets: 3, reps: 8,     rest: '60',  youtubeId: 'eGo4IYlbE5g', instructions: 'Hang from bar with overhand grip, pull body up until chin clears bar, lower slowly.' },
  { id: 3,  name: 'Squats',              category: 'Legs',      difficulty: 'Beginner',     equipment: 'Barbell',        muscles: 'Quads, Glutes, Hamstrings',      sets: 4, reps: 12,    rest: '90',  youtubeId: 'ultWZbUMPL8', instructions: 'Stand feet shoulder-width apart, brace core, lower hips until thighs are parallel to floor, drive through heels.' },
  { id: 4,  name: 'Bicep Curls',         category: 'Arms',      difficulty: 'Beginner',     equipment: 'Dumbbells',      muscles: 'Biceps',                         sets: 3, reps: 15,    rest: '45',  youtubeId: 'ykJmrZ5v0Oo', instructions: 'Stand with dumbbells at sides, curl up to shoulders keeping elbows pinned to sides.' },
  { id: 5,  name: 'Overhead Press',      category: 'Shoulders', difficulty: 'Intermediate', equipment: 'Barbell',        muscles: 'Deltoids, Triceps',              sets: 4, reps: 8,     rest: '90',  youtubeId: '2yjwXTZQDDI', instructions: 'Press barbell from shoulder height overhead until arms fully extended, keep core tight.' },
  { id: 6,  name: 'Running',             category: 'Cardio',    difficulty: 'Beginner',     equipment: 'None',           muscles: 'Full Body',                      sets: 1, reps: 30,    rest: '0',   youtubeId: 'kVnyY17VS9Y', instructions: 'Maintain steady pace, land midfoot, keep core engaged, arms relaxed at 90°.' },
  { id: 7,  name: 'Burpees',             category: 'HIIT',      difficulty: 'Advanced',     equipment: 'None',           muscles: 'Full Body',                      sets: 5, reps: 20,    rest: '30',  youtubeId: 'dZgVxmf6jkA', instructions: 'Drop to push-up position, perform push-up, jump feet to hands, explode up with arms overhead.' },
  { id: 8,  name: 'Deadlift',            category: 'Back',      difficulty: 'Advanced',     equipment: 'Barbell',        muscles: 'Lower Back, Glutes, Hamstrings', sets: 4, reps: 6,     rest: '120', youtubeId: 'op9kVnSso6Q', instructions: 'Hinge at hips, neutral spine, grip bar, drive through heels to stand tall, squeeze glutes at top.' },
  { id: 9,  name: 'Leg Press',           category: 'Legs',      difficulty: 'Beginner',     equipment: 'Machine',        muscles: 'Quads, Glutes',                  sets: 4, reps: 15,    rest: '60',  youtubeId: 'IZxyjW7MPJQ', instructions: 'Sit in machine, place feet shoulder-width on platform, press until legs extended, do not lock knees.' },
  { id: 10, name: 'Tricep Dips',         category: 'Arms',      difficulty: 'Intermediate', equipment: 'Parallel Bars',  muscles: 'Triceps, Chest',                 sets: 3, reps: 12,    rest: '60',  youtubeId: '2z8JmcrW-As', instructions: 'Support body on bars, lower until elbows at 90°, press back up, keep torso upright.' },
  { id: 11, name: 'Incline Press',       category: 'Chest',     difficulty: 'Intermediate', equipment: 'Dumbbells',      muscles: 'Upper Chest',                    sets: 3, reps: 12,    rest: '75',  youtubeId: '8iPEnn-ltC8', instructions: 'Set bench to 30-45°, press dumbbells from chest level to full extension, control the descent.' },
  { id: 12, name: 'Lateral Raises',      category: 'Shoulders', difficulty: 'Beginner',     equipment: 'Dumbbells',      muscles: 'Medial Deltoids',                sets: 3, reps: 15,    rest: '45',  youtubeId: '3VcKaXpzqRo', instructions: 'Stand with dumbbells at sides, raise arms to shoulder height with slight elbow bend, lower slowly.' },
  { id: 13, name: 'Romanian Deadlift',   category: 'Legs',      difficulty: 'Intermediate', equipment: 'Barbell',        muscles: 'Hamstrings, Glutes',             sets: 3, reps: 12,    rest: '75',  youtubeId: 'JCXUYuzwNrM', instructions: 'Hinge at hips keeping back flat, lower bar along legs until hamstring stretch, drive hips forward to stand.' },
  { id: 14, name: 'Cable Row',           category: 'Back',      difficulty: 'Beginner',     equipment: 'Cable Machine',  muscles: 'Mid Back, Biceps',               sets: 3, reps: 12,    rest: '60',  youtubeId: 'GZbfZ033f74', instructions: 'Sit at cable row, pull handle to lower chest, squeeze shoulder blades, return with control.' },

  // Yoga
  { id: 15, name: 'Downward Dog',        category: 'Yoga', difficulty: 'Beginner',     equipment: 'Yoga Mat', muscles: 'Hamstrings, Shoulders, Calves',  sets: 3, reps: '60s', rest: '15', youtubeId: 'j7rKKpwdXNE', instructions: 'Start on hands and knees, lift hips up and back forming an inverted V. Press heels toward floor, hold and breathe deeply.' },
  { id: 16, name: 'Warrior I',           category: 'Yoga', difficulty: 'Beginner',     equipment: 'Yoga Mat', muscles: 'Legs, Hip Flexors, Core',        sets: 2, reps: '45s', rest: '15', youtubeId: 'sTANio_2E0Q', instructions: 'Step one foot forward into a lunge, back foot at 45°, raise arms overhead, square hips to the front, hold and breathe.' },
  { id: 17, name: 'Warrior II',          category: 'Yoga', difficulty: 'Beginner',     equipment: 'Yoga Mat', muscles: 'Legs, Hips, Shoulders',          sets: 2, reps: '45s', rest: '15', youtubeId: 'wdln9qWYloU', instructions: 'Wide stance, front knee bent over ankle, arms extended parallel to floor, gaze over front hand, hold steady.' },
  { id: 18, name: 'Tree Pose',           category: 'Yoga', difficulty: 'Beginner',     equipment: 'Yoga Mat', muscles: 'Core, Ankles, Calves',           sets: 3, reps: '30s', rest: '10', youtubeId: '9kOCY0KNByw', instructions: 'Stand on one leg, place other foot on inner thigh or calf (not knee), hands at heart or overhead, focus on a fixed point.' },
  { id: 19, name: "Child's Pose",        category: 'Yoga', difficulty: 'Beginner',     equipment: 'Yoga Mat', muscles: 'Lower Back, Hips, Thighs',       sets: 3, reps: '60s', rest: '10', youtubeId: '4pKly2JojMw', instructions: 'Kneel and sit back on heels, fold forward extending arms overhead or alongside body, rest forehead on mat, breathe deeply.' },
  { id: 20, name: 'Cobra Pose',          category: 'Yoga', difficulty: 'Beginner',     equipment: 'Yoga Mat', muscles: 'Spine, Chest, Abdomen',          sets: 3, reps: '30s', rest: '15', youtubeId: '2MJGg-dUKh0', instructions: 'Lie face down, place hands under shoulders, press up lifting chest off floor, keep elbows slightly bent, open chest.' },
  { id: 21, name: 'Bridge Pose',         category: 'Yoga', difficulty: 'Beginner',     equipment: 'Yoga Mat', muscles: 'Glutes, Hamstrings, Lower Back',  sets: 3, reps: '45s', rest: '15', youtubeId: 'g_tea8ZNk5A', instructions: 'Lie on back, knees bent, feet flat. Press feet into floor, lift hips toward ceiling, clasp hands under back, hold.' },
  { id: 22, name: 'Pigeon Pose',         category: 'Yoga', difficulty: 'Intermediate', equipment: 'Yoga Mat', muscles: 'Hip Flexors, Piriformis, Glutes', sets: 2, reps: '60s', rest: '15', youtubeId: '149Iac5fmoE', instructions: 'From downward dog, bring one knee forward behind wrist, extend other leg back, lower hips, fold forward over front shin.' },
  { id: 23, name: 'Seated Forward Fold', category: 'Yoga', difficulty: 'Beginner',     equipment: 'Yoga Mat', muscles: 'Hamstrings, Spine, Calves',       sets: 3, reps: '45s', rest: '10', youtubeId: 'VaoV1PrYft4', instructions: 'Sit with legs extended, inhale to lengthen spine, exhale fold forward reaching for feet, keep back flat as long as possible.' },
  { id: 24, name: 'Boat Pose',           category: 'Yoga', difficulty: 'Intermediate', equipment: 'Yoga Mat', muscles: 'Core, Hip Flexors, Spine',        sets: 3, reps: '30s', rest: '20', youtubeId: 'hJbRpHZr_d0', instructions: 'Sit, lean back slightly, lift legs to 45°, extend arms forward parallel to floor, balance on sit bones, keep chest lifted.' },
  { id: 25, name: 'Camel Pose',          category: 'Yoga', difficulty: 'Intermediate', equipment: 'Yoga Mat', muscles: 'Chest, Hip Flexors, Back',        sets: 2, reps: '30s', rest: '20', youtubeId: 'UBMk30rjy0o', instructions: 'Kneel with hips over knees, place hands on lower back, open chest upward, reach back for heels, keep hips forward.' },
  { id: 26, name: 'Crow Pose',           category: 'Yoga', difficulty: 'Advanced',     equipment: 'Yoga Mat', muscles: 'Core, Arms, Wrists',              sets: 3, reps: '20s', rest: '30', youtubeId: '3p8EBPVZ2Iw', instructions: 'Squat, place hands shoulder-width on floor, bend elbows, lean forward placing knees on upper arms, shift weight forward and lift feet.' },
]

const difficultyColor = {
  Beginner:     'text-emerald-400 bg-emerald-400/10',
  Intermediate: 'text-amber-400 bg-amber-400/10',
  Advanced:     'text-red-400 bg-red-400/10',
}

export default function Workouts() {
  const [active, setActive]           = useState('All')
  const [selected, setSelected]       = useState(null)
  const [timerExercise, setTimerExercise] = useState(null)

  const filtered = active === 'All' ? workouts : workouts.filter(w => w.category === active)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Workouts</h1>
        <p className="text-slate-400 text-sm mt-1">Browse exercises, watch tutorials, and start your timer</p>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 flex-wrap">
        {categories.map(cat => (
          <button key={cat} onClick={() => setActive(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors
              ${active === cat ? 'bg-primary text-white' : 'bg-dark-card border border-dark-border text-slate-400 hover:text-white'}`}>
            {cat === 'Yoga' ? '🧘 Yoga' : cat}
          </button>
        ))}
      </div>

      {/* Yoga banner */}
      {active === 'Yoga' && (
        <div className="card bg-purple-500/10 border-purple-500/30">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🧘</span>
            <div>
              <h2 className="font-bold text-purple-300">Yoga Collection</h2>
              <p className="text-slate-400 text-sm">
                {workouts.filter(w => w.category === 'Yoga').length} poses · improve flexibility, balance, strength & mindfulness
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Exercise Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(w => (
          <div key={w.id} className="card hover:border-primary/50 transition-colors cursor-pointer group"
            onClick={() => setSelected(w)}>
            {/* YouTube Thumbnail */}
            <div className="rounded-lg overflow-hidden mb-3 relative" style={{ aspectRatio: '16/9' }}>
              <img
                src={`https://img.youtube.com/vi/${w.youtubeId}/hqdefault.jpg`}
                alt={w.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center shadow-lg">
                  <Play size={18} className="text-white ml-0.5" fill="white" />
                </div>
              </div>
              <div className="absolute top-2 right-2">
                <span className={`badge ${difficultyColor[w.difficulty]}`}>{w.difficulty}</span>
              </div>
              {w.category === 'Yoga' && (
                <div className="absolute top-2 left-2">
                  <span className="badge text-purple-300 bg-purple-500/20">🧘 Yoga</span>
                </div>
              )}
            </div>

            <div className="mb-2">
              <h3 className="font-semibold">{w.name}</h3>
              <p className="text-slate-400 text-xs mt-0.5">{w.category} · {w.muscles}</p>
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs text-slate-400 mb-3">
              <div className="flex items-center gap-1"><Zap size={12} className="text-primary" />{w.sets} sets</div>
              <div className="flex items-center gap-1"><Target size={12} className="text-primary" />{w.reps}</div>
              <div className="flex items-center gap-1"><Clock size={12} className="text-primary" />{w.rest}s rest</div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={e => { e.stopPropagation(); setTimerExercise(w) }}
                className="btn-primary flex-1 flex items-center justify-center gap-1.5 text-sm py-2">
                <Timer size={14} /> Start Timer
              </button>
              <button
                onClick={e => { e.stopPropagation(); setSelected(w) }}
                className="btn-secondary px-3 flex items-center gap-1.5 text-sm py-2">
                <Film size={14} className="text-red-400" /> Watch
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Exercise Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelected(null)}>
          <div className="card max-w-2xl w-full my-4" onClick={e => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold">{selected.name}</h2>
                <p className="text-slate-400 text-sm">{selected.category} · {selected.muscles}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`badge ${difficultyColor[selected.difficulty]}`}>{selected.difficulty}</span>
                <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-white ml-2 text-xl leading-none">×</button>
              </div>
            </div>

            <div className="mb-4">
              <YouTubeEmbed videoId={selected.youtubeId} title={selected.name} />
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              {[['Sets', selected.sets], ['Hold / Reps', selected.reps], ['Rest', `${selected.rest}s`]].map(([l, v]) => (
                <div key={l} className="bg-dark rounded-lg p-3 text-center">
                  <p className="text-xl font-bold text-primary">{v}</p>
                  <p className="text-xs text-slate-400">{l}</p>
                </div>
              ))}
            </div>

            <div className="space-y-3 text-sm mb-5">
              <div className="flex gap-2">
                <span className="text-slate-400 w-28 flex-shrink-0">Target Muscles:</span>
                <span className="text-white">{selected.muscles}</span>
              </div>
              <div className="flex gap-2">
                <span className="text-slate-400 w-28 flex-shrink-0">Equipment:</span>
                <span className="text-white">{selected.equipment}</span>
              </div>
              <div>
                <p className="text-slate-400 mb-1.5">Instructions:</p>
                <p className="text-slate-300 leading-relaxed bg-dark rounded-lg p-3">{selected.instructions}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                className="btn-primary flex items-center gap-2 flex-1 justify-center py-3"
                onClick={() => { setSelected(null); setTimerExercise(selected) }}>
                <Timer size={16} /> Start Workout Timer
              </button>
              <button onClick={() => setSelected(null)} className="btn-secondary px-5">Close</button>
            </div>
          </div>
        </div>
      )}

      {timerExercise && (
        <WorkoutTimer exercise={timerExercise} onClose={() => setTimerExercise(null)} />
      )}
    </div>
  )
}
