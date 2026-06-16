import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuiz } from '../context/QuizContext'
import { loadQuestions } from '../data/questions'

export default function Result() {
  const { session, startSession, clearSession } = useQuiz()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!session) navigate('/', { replace: true })
  }, [session, navigate])

  if (!session) return null

  const handlePlayAgain = async () => {
    setLoading(true)
    setError('')
    try {
      const qs = await loadQuestions()
      startSession(qs)
      navigate('/quiz')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load questions.')
      setLoading(false)
    }
  }

  const handleHome = () => {
    clearSession()
    navigate('/')
  }

  const stats = [
    { value: session.correct, label: 'CORRECT', bg: '#7ce05b' },
    { value: session.wrong, label: 'WRONG', bg: '#ff5da2' },
    { value: session.answered, label: 'ANSWERED', bg: '#ffc93c' },
  ]

  return (
    <div className="halftone flex min-h-screen flex-col items-center justify-center px-5 py-12">
      <div className="font-display text-2xl tracking-[2px] text-white md:text-3xl">
        GREAT JOB!
      </div>
      <div className="font-display title-stroke text-6xl text-[#ffd33d] md:text-8xl">
        DONE
      </div>

      /* Total score */
      <div className="brutal my-7 rounded-3xl bg-[#211d3d] px-12 py-7 text-center md:px-20">
        <div className="font-display text-sm tracking-[4px] text-[#9b93d6]">
          TOTAL SCORE
        </div>
        <div className="font-display text-6xl text-[#2ed0c8] [text-shadow:3px_3px_0_#15122b] md:text-8xl">
          {session.score.toLocaleString('en-US')}
        </div>
      </div>

      {/* Statistik */}
      <div className="mb-9 flex w-full max-w-xl gap-3 md:gap-5">
        {stats.map((s) => (
          <div
            key={s.label}
            className="brutal flex-1 rounded-2xl py-5 text-center"
            style={{ background: s.bg }}
          >
            <div className="font-display text-4xl leading-none text-[#15122b] md:text-5xl">
              {s.value}
            </div>
            <div className="font-display mt-1 text-xs tracking-wide text-[#15122b] md:text-sm">
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {error && (
        <div className="brutal-sm mb-4 w-full max-w-xl rounded-xl bg-[#ff5da2] px-4 py-3 text-center font-bold text-[#15122b]">
          {error}
        </div>
      )}

      {/* Aksi */}
      <div className="flex w-full max-w-xl flex-col gap-4 sm:flex-row">
        <button
          onClick={handlePlayAgain}
          disabled={loading}
          className="brutal brutal-btn font-display flex-1 rounded-2xl bg-[#2ed0c8] py-4 text-2xl text-[#15122b] disabled:opacity-60"
        >
          {loading ? 'LOADING…' : 'PLAY AGAIN ↻'}
        </button>
        <button
          onClick={handleHome}
          className="brutal brutal-btn font-display flex-1 rounded-2xl bg-white py-4 text-2xl text-[#15122b]"
        >
          HOME
        </button>
      </div>
    </div>
  )
}
