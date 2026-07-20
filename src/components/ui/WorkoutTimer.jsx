import { useState, useEffect, useRef, useCallback } from 'react'
import { Play, Pause, RotateCcw, SkipForward, CheckCircle2, X } from 'lucide-react'

export default function WorkoutTimer({ exercise, onClose }) {
  const [phase, setPhase]         = useState('ready') // ready | work | rest | done
  const [currentSet, setCurrentSet] = useState(1)
  const [elapsed, setElapsed]     = useState(0)   // work stopwatch (seconds)
  const [restLeft, setRestLeft]   = useState(0)   // rest countdown (seconds)
  const [running, setRunning]     = useState(false)

  const intervalRef  = useRef(null)
  const phaseRef     = useRef('ready')
  const restLeftRef  = useRef(0)
  const currentSetRef = useRef(1)

  const restSeconds = parseInt(exercise.rest) || 60
  const totalSets   = exercise.sets

  const fmt = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

  const stopInterval = () => {
    clearInterval(intervalRef.current)
    intervalRef.current = null
  }

  const startInterval = useCallback(() => {
    stopInterval()
    intervalRef.current = setInterval(() => {
      if (phaseRef.current === 'work') {
        setElapsed(e => e + 1)
      } else if (phaseRef.current === 'rest') {
        const next = restLeftRef.current - 1
        restLeftRef.current = next
        setRestLeft(next)
        if (next <= 0) {
          stopInterval()
          const nextSet = currentSetRef.current + 1
          if (nextSet > totalSets) {
            phaseRef.current = 'done'
            setPhase('done')
          } else {
            currentSetRef.current = nextSet
            setCurrentSet(nextSet)
            phaseRef.current = 'work'
            setPhase('work')
            // auto-start next set timer
            startInterval()
          }
        }
      }
    }, 1000)
  }, [totalSets])

  useEffect(() => () => stopInterval(), [])

  const startSet = () => {
    phaseRef.current = 'work'
    setPhase('work')
    setRunning(true)
    startInterval()
  }

  const pauseResume = () => {
    if (running) {
      stopInterval()
      setRunning(false)
    } else {
      setRunning(true)
      startInterval()
    }
  }

  const completeSet = () => {
    stopInterval()
    setRunning(false)
    if (currentSetRef.current >= totalSets) {
      phaseRef.current = 'done'
      setPhase('done')
    } else {
      const r = restSeconds
      restLeftRef.current = r
      setRestLeft(r)
      phaseRef.current = 'rest'
      setPhase('rest')
      setRunning(true)
      startInterval()
    }
  }

  const skipRest = () => {
    stopInterval()
    const nextSet = currentSetRef.current + 1
    currentSetRef.current = nextSet
    setCurrentSet(nextSet)
    restLeftRef.current = 0
    setRestLeft(0)
    phaseRef.current = 'work'
    setPhase('work')
    setRunning(true)
    startInterval()
  }

  const reset = () => {
    stopInterval()
    phaseRef.current = 'ready'
    currentSetRef.current = 1
    restLeftRef.current = 0
    setPhase('ready')
    setCurrentSet(1)
    setElapsed(0)
    setRestLeft(0)
    setRunning(false)
  }

  const phaseColor = { ready: 'text-slate-400', work: 'text-primary', rest: 'text-amber-400', done: 'text-emerald-400' }
  const phaseLabel = { ready: 'Ready', work: 'Working', rest: 'Rest', done: 'Complete!' }

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="card max-w-sm w-full">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-xl font-bold">{exercise.name}</h2>
            <p className="text-slate-400 text-sm">{exercise.muscles || exercise.muscle}</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={20} /></button>
        </div>

        {/* Set Progress Bars */}
        <div className="flex gap-2 mb-5">
          {Array.from({ length: totalSets }, (_, i) => (
            <div key={i} className={`flex-1 h-2 rounded-full transition-all ${
              i + 1 < currentSet  ? 'bg-emerald-500' :
              i + 1 === currentSet ? 'bg-primary'     : 'bg-dark-border'
            }`} />
          ))}
        </div>

        {/* Phase Label */}
        <p className={`text-center text-sm font-semibold uppercase tracking-widest mb-3 ${phaseColor[phase]}`}>
          {phaseLabel[phase]}
        </p>

        {/* Timer Display */}
        <div className="text-center mb-4">
          {phase === 'rest' ? (
            <div className="relative w-32 h-32 mx-auto">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" fill="none" stroke="#1e293b" strokeWidth="8" />
                <circle cx="60" cy="60" r="50" fill="none" stroke="#f59e0b" strokeWidth="8"
                  strokeDasharray={`${2 * Math.PI * 50}`}
                  strokeDashoffset={`${2 * Math.PI * 50 * (1 - restLeft / restSeconds)}`}
                  strokeLinecap="round" style={{ transition: 'stroke-dashoffset 0.9s linear' }} />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-amber-400">{fmt(restLeft)}</span>
                <span className="text-xs text-slate-400">rest</span>
              </div>
            </div>
          ) : phase === 'done' ? (
            <div className="py-6">
              <CheckCircle2 size={64} className="text-emerald-400 mx-auto mb-2" />
              <p className="text-emerald-400 font-bold text-lg">Workout Complete!</p>
              <p className="text-slate-400 text-sm mt-1">Total time: {fmt(elapsed)}</p>
            </div>
          ) : (
            <div className="py-4">
              <p className="text-5xl font-bold text-primary">{fmt(elapsed)}</p>
              <p className="text-slate-400 text-sm mt-2">
                Set {currentSet} of {totalSets} · {exercise.reps} reps
              </p>
            </div>
          )}
        </div>

        {/* Controls */}
        {phase === 'ready' && (
          <button onClick={startSet}
            className="btn-primary w-full flex items-center justify-center gap-2 py-3">
            <Play size={18} /> Start Set {currentSet}
          </button>
        )}

        {phase === 'work' && (
          <div className="flex gap-3">
            <button onClick={pauseResume}
              className="btn-secondary flex items-center justify-center gap-2 px-4">
              {running ? <Pause size={18} /> : <Play size={18} />}
            </button>
            <button onClick={completeSet}
              className="btn-primary flex-1 flex items-center justify-center gap-2">
              <CheckCircle2 size={18} /> Done — Set {currentSet}
            </button>
          </div>
        )}

        {phase === 'rest' && (
          <button onClick={skipRest}
            className="btn-secondary w-full flex items-center justify-center gap-2">
            <SkipForward size={16} /> Skip Rest
          </button>
        )}

        {phase === 'done' && (
          <div className="flex gap-3">
            <button onClick={reset} className="btn-secondary flex-1 flex items-center justify-center gap-2">
              <RotateCcw size={16} /> Repeat
            </button>
            <button onClick={onClose} className="btn-primary flex-1">Finish</button>
          </div>
        )}

        <button onClick={reset}
          className="w-full text-xs text-slate-500 hover:text-slate-300 mt-3 flex items-center justify-center gap-1">
          <RotateCcw size={12} /> Reset
        </button>
      </div>
    </div>
  )
}
