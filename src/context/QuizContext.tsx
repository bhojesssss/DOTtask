import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import type { Question } from '../data/questions'

export interface QuizSession {
  questions: Question[]
  current: number
  score: number
  correct: number
  wrong: number
  answered: number
  finished: boolean
}

interface QuizState {
  username: string
  isLoggedIn: boolean
  login: (username: string) => void
  logout: () => void
  session: QuizSession | null
  startSession: (questions: Question[]) => void
  recordAnswer: (correct: boolean, points: number) => void
  advance: () => void
  finishSession: () => void
  clearSession: () => void
}

const QuizContext = createContext<QuizState | undefined>(undefined)

const STORAGE_KEY = 'trivia:state'

function loadStored(): { username: string; session: QuizSession | null } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    /* abaikan localStorage yang rusak */
  }
  return { username: '', session: null }
}

export function QuizProvider({ children }: { children: ReactNode }) {
  const stored = loadStored()
  const [username, setUsername] = useState(stored.username)
  const [session, setSession] = useState<QuizSession | null>(stored.session)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ username, session }))
  }, [username, session])

  const login = (name: string) => setUsername(name)

  const logout = () => {
    setUsername('')
    setSession(null)
  }

  const startSession = (questions: Question[]) =>
    setSession({
      questions,
      current: 0,
      score: 0,
      correct: 0,
      wrong: 0,
      answered: 0,
      finished: false,
    })

  const recordAnswer = (correct: boolean, points: number) =>
    setSession((s) =>
      s
        ? {
          ...s,
          score: s.score + points,
          correct: s.correct + (correct ? 1 : 0),
          wrong: s.wrong + (correct ? 0 : 1),
          answered: s.answered + 1,
        }
        : s,
    )

  const advance = () =>
    setSession((s) => {
      if (!s) return s
      const next = s.current + 1
      if (next >= s.questions.length) return { ...s, finished: true }
      return { ...s, current: next }
    })

  const finishSession = () =>
    setSession((s) => (s ? { ...s, finished: true } : s))

  const clearSession = () => setSession(null)

  return (
    <QuizContext.Provider
      value={{
        username,
        isLoggedIn: username !== '',
        login,
        logout,
        session,
        startSession,
        recordAnswer,
        advance,
        finishSession,
        clearSession,
      }}
    >
      {children}
    </QuizContext.Provider>
  )
}

export function useQuiz() {
  const ctx = useContext(QuizContext)
  if (!ctx) throw new Error('useQuiz must be used within a QuizProvider')
  return ctx
}
