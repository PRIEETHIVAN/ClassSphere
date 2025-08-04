import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { Loader2 } from 'lucide-react'

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredRole?: 'teacher' | 'student'
  redirectTo?: string
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredRole,
  redirectTo = '/login',
}) => {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span>Loading...</span>
        </div>
      </div>
    )
  }

  if (!user) {
    // Redirect to login with return URL
    return <Navigate to={redirectTo} state={{ from: location }} replace />
  }

  if (requiredRole && user.user_metadata?.role !== requiredRole) {
    // Redirect to appropriate dashboard based on user role
    const userRole = user.user_metadata?.role
    const dashboardPath = userRole === 'teacher' ? '/teacher/dashboard' : '/student/dashboard'
    return <Navigate to={dashboardPath} replace />
  }

  return <>{children}</>
}

export default ProtectedRoute 