import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuiz } from '../context/QuizContext'
import { loadQuestions } from '../data/questions'
import { QUIZ_CONFIG } from '../config'

export default function Home() {
  const { username, logout, session, startSession } = useQuiz()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const inProgress = !!session && !session.finished && session.current > 0

  const handleStart = async () => {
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

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="halftone min-h-screen px-5 py-8 md:px-14 md:py-9">
      {/* Top bar */}
      <div className="mx-auto mb-7 flex max-w-6xl items-center justify-between">
        <div className="font-display text-3xl text-[#ffd33d] [text-shadow:4px_4px_0_#15122b] md:text-4xl">
          TRIVIA
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleLogout}
            title="Log out"
            className="brutal-sm brutal-btn font-display flex h-11 w-11 items-center justify-center rounded-full bg-[#ffc93c] text-[#15122b]"
          >
            {(username[0] || 'U').toUpperCase()}
          </button>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-8 lg:flex-row">
        {/* Left: locked quiz settings */}
        <div className="brutal flex flex-[1.2] flex-col rounded-3xl bg-white p-7 md:p-9">
          <h1 className="font-display text-3xl text-[#15122b] md:text-4xl">
            START QUIZ
          </h1>
          <p className="mb-6 font-semibold text-[#6b6685]">
            Press start to begin the quiz.
          </p>

          {/* Number of questions */}
          <label className="font-display mb-2.5 block text-sm text-[#15122b]">
            QUESTIONS
          </label>
          <div className="brutal font-display mb-6 flex items-center rounded-xl bg-[#f3f1ff] px-4 py-3.5 text-xl text-[#15122b]">
            {QUIZ_CONFIG.amount} QUESTIONS
          </div>

          {/* Difficulty */}
          <label className="font-display mb-2.5 block text-sm text-[#15122b]">
            DIFFICULTY
          </label>
          <div className="mb-7 flex gap-3">
            <div className="brutal font-display flex-1 rounded-xl bg-[#7ce05b] py-3 text-center text-base text-[#15122b]">
              HARD
            </div>
          </div>

          {error && (
            <div className="brutal-sm mb-4 rounded-xl bg-[#ff5da2] px-4 py-3 font-bold text-[#15122b]">
              {error}
            </div>
          )}

          <button
            onClick={handleStart}
            disabled={loading}
            className="brutal brutal-btn font-display mt-auto rounded-2xl bg-[#2ed0c8] py-5 text-3xl text-[#15122b] disabled:opacity-60"
          >
            {loading ? 'LOADING…' : 'START ▶'}
          </button>
        </div>

        {/* Right: category + resume */}
        <div className="flex flex-1 flex-col gap-6">
          {/* Category */}
          <div className="brutal relative flex flex-1 flex-col items-center justify-center overflow-hidden rounded-3xl bg-[#211d3d] p-8 text-center">
            <span className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#5b4fe0] opacity-50" />
            <div className="font-display relative text-xs tracking-[3px] text-[#9b93d6]">
              CATEGORY
            </div>
            <div className="font-display relative mt-2 text-2xl tracking-[2px] text-[#9b93d6]">
              ENTERTAINMENT
            </div>
            <div className="font-display relative text-5xl text-[#ffd33d] [text-shadow:3px_3px_0_#15122b] md:text-6xl">
              MUSIC
            </div>
            <div className="brutal-sm font-display relative mt-5 rounded-xl bg-[#ff5da2] px-5 py-2 text-[#15122b]">
              30 QUESTIONS · HARD
            </div>
          </div>

          {/* Resume */}
          {inProgress && session && (
            <div className="brutal rounded-3xl bg-[#ff5da2] p-6">
              <div className="mb-3 flex items-center justify-between">
                <div className="font-display text-xl text-[#15122b]">
                  CONTINUE QUIZ
                </div>
                <div className="font-display text-lg text-[#15122b]">
                  {session.current} / {session.questions.length}
                </div>
              </div>
              <div className="brutal-sm mb-4 h-4 overflow-hidden rounded-lg bg-white">
                <div
                  className="h-full bg-[#2ed0c8]"
                  style={{
                    width: `${(session.current / session.questions.length) * 100}%`,
                  }}
                />
              </div>
              <button
                onClick={() => navigate('/quiz')}
                className="brutal-btn font-display w-full rounded-xl bg-[#15122b] py-3.5 text-lg tracking-wide text-[#ffd33d]"
              >
                RESUME ↻
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
