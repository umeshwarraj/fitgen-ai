import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { Zap, ArrowLeft } from 'lucide-react'
import { useState } from 'react'

export default function ForgotPassword() {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const [sent, setSent] = useState(false)

  const onSubmit = async () => {
    // api.post('/auth/forgot-password', data)
    setSent(true)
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
          {sent ? (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📧</span>
              </div>
              <h2 className="text-xl font-bold mb-2">Check your email</h2>
              <p className="text-slate-400 text-sm mb-6">We've sent a password reset link to your email address.</p>
              <Link to="/login" className="btn-primary inline-flex items-center gap-2">
                <ArrowLeft size={16} /> Back to Login
              </Link>
            </div>
          ) : (
            <>
              <h1 className="text-2xl font-bold mb-1">Forgot password?</h1>
              <p className="text-slate-400 text-sm mb-6">Enter your email and we'll send a reset link.</p>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="label">Email</label>
                  <input className="input" type="email" placeholder="you@example.com"
                    {...register('email', { required: 'Email is required' })} />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                </div>
                <button type="submit" className="btn-primary w-full py-3">Send Reset Link</button>
              </form>
              <p className="text-center text-sm text-slate-400 mt-5">
                <Link to="/login" className="text-primary hover:text-primary-light inline-flex items-center gap-1">
                  <ArrowLeft size={14} /> Back to Login
                </Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
