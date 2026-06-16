import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuiz } from '../context/QuizContext'
import { QUIZ_CONFIG, pointsFor } from '../config'

const BADGE_COLORS = ['#ffc93c', '#15122b', '#ff5da2', '#7ce05b']
const LETTERS = ['A', 'B', 'C', 'D']

export default function Quiz() {
  const { session, recordAnswer, advance, finishSession } = useQuiz()
  const navigate = useNavigate()

  const [selected, setSelected] = useState<number | null>(null)
  const [timeLeft, setTimeLeft] = useState<number>(QUIZ_CONFIG.timePerQuestion)
  const [timeUp, setTimeUp] = useState(false)

  const current = session?.current ?? 0

  useEffect(() => {
    setSelected(null)
    setTimeLeft(QUIZ_CONFIG.timePerQuestion)
    setTimeUp(false)
  }, [current])

  useEffect(() => {
    if (!session) navigate('/', { replace: true })
    else if (session.finished) navigate('/result', { replace: true })
  }, [session, navigate])

  useEffect(() => {
    if (!session || session.finished || selected !== null || timeUp) return
    if (timeLeft <= 0) {
      setTimeUp(true)
      return
    }
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000)
    return () => clearTimeout(id)
  }, [timeLeft, selected, timeUp, session])

  if (!session || session.finished) return null

  const q = session.questions[current]
  const total = session.questions.length
  const answered = selected !== null

  const handleSelect = (i: number) => {
    if (answered || timeUp) return
    setSelected(i)
    const correct = i === q.answer
    recordAnswer(correct, correct ? pointsFor(timeLeft) : 0)
    setTimeout(() => advance(), 1000)
  }

  const handleTimeUpFinish = () => {
    finishSession()
  }

  const optionBg = (i: number) => {
    if (!answered) return '#ffffff'
    if (i === q.answer) return '#7ce05b'
    if (i === selected) return '#ff5da2'
    return '#ffffff'
  }

  return (
    <div className="halftone min-h-screen px-5 py-7 md:px-14">
      <div className="mx-auto flex max-w-4xl flex-col">
        {/* Top bar */}
        <div className="mb-5 flex items-center justify-between gap-2">
          <div className="brutal-sm font-display rounded-xl bg-[#ffd33d] px-3 py-1.5 text-sm text-[#15122b] md:px-4 md:py-2 md:text-lg">
            Q {current + 1} / {total}
          </div>
          <div className="flex items-center gap-2 md:gap-3">
            <div className="brutal-sm font-display rounded-xl bg-[#ff5da2] px-3 py-1.5 text-sm text-[#15122b] md:px-4 md:py-2 md:text-lg">
              +{pointsFor(timeLeft)} PTS
            </div>
            <div
              className="brutal font-display flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl md:h-14 md:w-14 md:text-2xl"
              style={{ color: timeLeft <= 5 ? '#e8385a' : '#15122b' }}
            >
              {timeLeft}
            </div>
          </div>
        </div>

        {/* Progress segmen */}
        <div className="mb-7 flex gap-1 md:gap-1.5">
          {session.questions.map((_, i) => (
            <div
              key={i}
              className="h-2.5 flex-1 rounded border-2 border-[#15122b] md:h-3 md:rounded-md"
              style={{
                background:
                  i < current ? '#7ce05b' : i === current ? '#ffd33d' : '#3a3568',
              }}
            />
          ))}
        </div>

        {/* Kartu soal */}
        <div className="brutal mb-7 rounded-3xl bg-white px-5 py-7 text-center md:px-7 md:py-9">
          <div className="font-display text-xl leading-snug text-[#15122b] md:text-3xl">
            {q.question}
          </div>
        </div>

        {/* Pilihan */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              disabled={answered}
              className="brutal brutal-btn flex items-center gap-4 rounded-2xl px-4 py-4 text-left md:px-5 md:py-5"
              style={{
                background: optionBg(i),
                opacity: answered && i !== q.answer && i !== selected ? 0.55 : 1,
              }}
            >
              <span
                className="font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-[3px] border-[#15122b] text-xl"
                style={{
                  background: BADGE_COLORS[i],
                  color: i === 1 ? '#ffffff' : '#15122b',
                }}
              >
                {LETTERS[i]}
              </span>
              <span className="font-display text-xl text-[#15122b] md:text-2xl">
                {opt}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Pop-up waktu habis */}
      {timeUp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#3a3568]/80 px-5">
          <div className="brutal w-full max-w-lg rounded-3xl bg-[#ffd33d] px-6 py-8 text-center md:px-14 md:py-10">
            {/* ikon jam */}
            <div className="brutal relative mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-white md:h-24 md:w-24">
              <span className="absolute top-3 h-6 w-[5px] origin-bottom rounded bg-[#e8385a] md:top-4 md:h-7" />
              <span className="absolute top-[22px] h-4 w-[5px] origin-bottom rotate-[110deg] rounded bg-[#15122b] md:top-[26px] md:h-5" />
              <span className="h-3 w-3 rounded-full bg-[#15122b]" />
            </div>
            <div className="font-display text-4xl text-[#e8385a] [text-shadow:2px_2px_0_#15122b] md:text-5xl">
              TIME'S UP!
            </div>
            <p className="mb-7 mt-3 font-bold text-[#15122b]">
              Oh no, you ran out of time for this question. The quiz is over —
              let's see your results!
            </p>
            <button
              onClick={handleTimeUpFinish}
              className="brutal brutal-btn font-display rounded-2xl bg-[#2ed0c8] px-8 py-4 text-xl text-[#15122b] md:px-10 md:text-2xl"
            >
              SEE RESULTS ▶
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
