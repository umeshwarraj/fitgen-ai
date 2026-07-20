import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ui/ProtectedRoute'
import Layout from './components/layout/Layout'

import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import ForgotPassword from './pages/auth/ForgotPassword'
import Dashboard from './pages/dashboard/Dashboard'
import Workouts from './pages/workout/Workouts'
import AIGenerator from './pages/ai/AIGenerator'
import DietPlanner from './pages/ai/DietPlanner'
import Progress from './pages/progress/Progress'
import ExerciseLibrary from './pages/library/ExerciseLibrary'
import WaterTracker from './pages/tracker/WaterTracker'
import SleepTracker from './pages/tracker/SleepTracker'
import AICoach from './pages/coach/AICoach'
import Challenges from './pages/challenges/Challenges'
import Reports from './pages/reports/Reports'
import AdminUsers from './pages/admin/AdminUsers'
import AdminExercises from './pages/admin/AdminExercises'
import AdminAnalytics from './pages/admin/AdminAnalytics'
import BlankPageDebug from './BlankPageDebug'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          <Route path="/" element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            {/* debug route to confirm React rendering */}
            <Route path="__debug" element={<BlankPageDebug />} />
            <Route path="workouts" element={<Workouts />} />
            <Route path="ai-generator" element={<AIGenerator />} />
            <Route path="diet-planner" element={<DietPlanner />} />
            <Route path="progress" element={<Progress />} />
            <Route path="library" element={<ExerciseLibrary />} />
            <Route path="water-tracker" element={<WaterTracker />} />
            <Route path="sleep-tracker" element={<SleepTracker />} />
            <Route path="ai-coach" element={<AICoach />} />
            <Route path="challenges" element={<Challenges />} />
            <Route path="reports" element={<Reports />} />

            <Route path="admin/users" element={<ProtectedRoute adminOnly><AdminUsers /></ProtectedRoute>} />
            <Route path="admin/exercises" element={<ProtectedRoute adminOnly><AdminExercises /></ProtectedRoute>} />
            <Route path="admin/analytics" element={<ProtectedRoute adminOnly><AdminAnalytics /></ProtectedRoute>} />
          </Route>

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
