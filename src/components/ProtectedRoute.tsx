import { Navigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import { useQuiz } from '../context/QuizContext'

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isLoggedIn } = useQuiz()
  if (!isLoggedIn) return <Navigate to="/login" replace />
  return <>{children}</>
}
