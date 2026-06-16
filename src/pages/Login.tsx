import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuiz } from '../context/QuizContext'

export default function Login() {
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useQuiz()
  const navigate = useNavigate()

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (name.trim().length < 3) {
      setError('Username must be at least 3 characters')
      return
    }
    if (password.length < 1) {
      setError('Password cannot be empty')
      return
    }
    login(name.trim())
    navigate('/')
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      {/* Hero */}
      <div className="halftone relative flex flex-col items-center justify-center gap-6 border-b-4 border-[#15122b] py-14 md:w-[46%] md:border-b-0 md:border-r-4">
        {/* bentuk dekoratif */}
        <span className="brutal-sm absolute left-10 top-12 hidden h-11 w-11 -rotate-12 rounded-[10px] bg-[#ffc93c] md:block" />
        <span className="brutal-sm absolute bottom-24 right-16 hidden h-9 w-9 rounded-full bg-[#7ce05b] md:block" />
        <span className="brutal-sm absolute bottom-40 left-20 hidden h-7 w-7 rotate-12 bg-[#ff5da2] md:block" />

        <div className="font-display text-center text-7xl leading-none text-[#ffd33d] md:text-8xl [text-shadow:-4px_-4px_0_#15122b,4px_-4px_0_#15122b,-4px_4px_0_#15122b,4px_4px_0_#15122b,11px_12px_0_rgba(0,0,0,0.32)]">
          TRIVIA
        </div>
        <div className="brutal font-display rounded-xl bg-[#2ed0c8] px-6 py-2.5 text-lg text-[#15122b]">
          TEST YOUR KNOWLEDGE!
        </div>
      </div>

      {/* Form */}
      <div className="flex flex-1 items-center justify-center bg-[#efedfb] px-6 py-14 md:px-20">
        <form onSubmit={handleSubmit} className="w-full max-w-md">
          <h1 className="font-display text-4xl text-[#15122b] md:text-5xl">
            WELCOME
          </h1>
          <p className="mb-7 mt-1 font-semibold text-[#6b6685]">
            Sign in to keep playing.
          </p>

          <label className="font-display mb-2 block text-sm text-[#15122b]">
            USERNAME
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              setError('')
            }}
            placeholder="trivia_master"
            className="brutal brutal-input mb-5 rounded-xl bg-white px-4 py-3.5 text-lg text-[#15122b]"
          />

          <label className="font-display mb-2 block text-sm text-[#15122b]">
            PASSWORD
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              setError('')
            }}
            placeholder="••••••••"
            className="brutal brutal-input mb-6 rounded-xl bg-white px-4 py-3.5 text-lg tracking-widest text-[#15122b]"
          />

          {error && (
            <p className="mb-4 font-bold text-[#e8385a]">{error}</p>
          )}

          <button
            type="submit"
            className="brutal brutal-btn font-display w-full rounded-2xl bg-[#2ed0c8] py-4 text-2xl text-[#15122b]"
          >
            SIGN IN
          </button>
        </form>
      </div>
    </div>
  )
}
