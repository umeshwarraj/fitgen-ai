import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { Zap } from 'lucide-react'
import { useState } from 'react'

export default function Register() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm()
  const { login } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      // Mock register — replace with api.post('/auth/register', data)
      const mockUser = { id: '1', name: data.name, email: data.email, role: 'user' }
      login(mockUser, 'mock_token_123')
      navigate('/dashboard')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <Zap size={22} className="text-white" />
          </div>
          <span className="text-2xl font-bold">FitGen <span className="text-primary">AI</span></span>
        </div>

        <div className="card">
          <h1 className="text-2xl font-bold mb-1">Create account</h1>
          <p className="text-slate-400 text-sm mb-6">Start your fitness journey today</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="label">Full Name</label>
              <input className="input" placeholder="Alex Johnson"
                {...register('name', { required: 'Name is required' })} />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="label">Email</label>
              <input className="input" type="email" placeholder="you@example.com"
                {...register('email', { required: 'Email is required' })} />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Password</label>
                <input className="input" type="password" placeholder="••••••••"
                  {...register('password', { required: true, minLength: { value: 6, message: 'Min 6 chars' } })} />
                {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
              </div>
              <div>
                <label className="label">Confirm</label>
                <input className="input" type="password" placeholder="••••••••"
                  {...register('confirm', { validate: v => v === watch('password') || 'Passwords do not match' })} />
                {errors.confirm && <p className="text-red-400 text-xs mt-1">{errors.confirm.message}</p>}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="label">Age</label>
                <input className="input" type="number" placeholder="25"
                  {...register('age', { required: true, min: 13, max: 100 })} />
              </div>
              <div>
                <label className="label">Height (cm)</label>
                <input className="input" type="number" placeholder="175"
                  {...register('height', { required: true })} />
              </div>
              <div>
                <label className="label">Weight (kg)</label>
                <input className="input" type="number" placeholder="70"
                  {...register('weight', { required: true })} />
              </div>
            </div>
            <div>
              <label className="label">Gender</label>
              <select className="input" {...register('gender', { required: true })}>
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="label">Fitness Goal</label>
              <select className="input" {...register('goal', { required: true })}>
                <option value="">Select goal</option>
                <option value="lose_weight">Lose Weight</option>
                <option value="build_muscle">Build Muscle</option>
                <option value="stay_fit">Stay Fit</option>
                <option value="improve_endurance">Improve Endurance</option>
              </select>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3">
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm text-slate-400 mt-5">
            Already have an account?{' '}
            <Link to="/login" className="text-primary hover:text-primary-light font-medium">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
