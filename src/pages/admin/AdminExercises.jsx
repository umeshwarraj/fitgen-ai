import { useState } from 'react'
import { Plus, Pencil, Trash2, X } from 'lucide-react'
import { useForm } from 'react-hook-form'

const initialExercises = [
  { id: 1, name: 'Bench Press', muscle: 'Chest', equipment: 'Barbell', difficulty: 'Intermediate' },
  { id: 2, name: 'Deadlift', muscle: 'Back', equipment: 'Barbell', difficulty: 'Advanced' },
  { id: 3, name: 'Squat', muscle: 'Legs', equipment: 'Barbell', difficulty: 'Intermediate' },
  { id: 4, name: 'Pull-up', muscle: 'Back', equipment: 'Pull-up Bar', difficulty: 'Intermediate' },
  { id: 5, name: 'Overhead Press', muscle: 'Shoulders', equipment: 'Barbell', difficulty: 'Intermediate' },
]

const diffColor = { Beginner: 'text-emerald-400 bg-emerald-400/10', Intermediate: 'text-accent bg-accent/10', Advanced: 'text-red-400 bg-red-400/10' }

export default function AdminExercises() {
  const [exercises, setExercises] = useState(initialExercises)
  const [showForm, setShowForm] = useState(false)
  const { register, handleSubmit, reset } = useForm()

  const onSubmit = (data) => {
    setExercises(p => [...p, { ...data, id: Date.now() }])
    reset()
    setShowForm(false)
  }

  const remove = (id) => setExercises(p => p.filter(e => e.id !== id))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Manage Exercises</h1>
          <p className="text-slate-400 text-sm mt-1">{exercises.length} exercises in library</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
          <Plus size={16} /> Add Exercise
        </button>
      </div>

      {showForm && (
        <div className="card border-primary/30">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Add New Exercise</h2>
            <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-white"><X size={18} /></button>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Exercise Name</label>
              <input className="input" placeholder="e.g. Bench Press" {...register('name', { required: true })} />
            </div>
            <div>
              <label className="label">Target Muscle</label>
              <select className="input" {...register('muscle', { required: true })}>
                <option value="">Select</option>
                {['Chest', 'Back', 'Legs', 'Arms', 'Shoulders', 'Core', 'Full Body'].map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Equipment</label>
              <input className="input" placeholder="e.g. Barbell, Dumbbells" {...register('equipment', { required: true })} />
            </div>
            <div>
              <label className="label">Difficulty</label>
              <select className="input" {...register('difficulty', { required: true })}>
                <option value="">Select</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="label">Description</label>
              <textarea className="input resize-none" rows={3} placeholder="Exercise description and instructions..." {...register('description')} />
            </div>
            <div className="sm:col-span-2 flex gap-3">
              <button type="submit" className="btn-primary">Save Exercise</button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-slate-400 text-left border-b border-dark-border">
                <th className="pb-3 font-medium">Name</th>
                <th className="pb-3 font-medium">Muscle</th>
                <th className="pb-3 font-medium">Equipment</th>
                <th className="pb-3 font-medium">Difficulty</th>
                <th className="pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-border">
              {exercises.map(ex => (
                <tr key={ex.id} className="hover:bg-dark/50 transition-colors">
                  <td className="py-3 font-medium">{ex.name}</td>
                  <td className="py-3 text-slate-400">{ex.muscle}</td>
                  <td className="py-3 text-slate-400">{ex.equipment}</td>
                  <td className="py-3">
                    <span className={`badge ${diffColor[ex.difficulty]}`}>{ex.difficulty}</span>
                  </td>
                  <td className="py-3">
                    <div className="flex gap-3">
                      <button className="text-slate-400 hover:text-primary transition-colors"><Pencil size={15} /></button>
                      <button onClick={() => remove(ex.id)} className="text-slate-400 hover:text-red-400 transition-colors"><Trash2 size={15} /></button>
                    </div>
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
