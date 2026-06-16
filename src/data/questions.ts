import { QUIZ_CONFIG } from '../config'

export interface Question {
  id: number
  question: string
  options: string[]
  /** index jawaban benar di dalam `options` */
  answer: number
}

const API_URL =
  `https://opentdb.com/api.php?amount=${QUIZ_CONFIG.amount}` +
  `&category=${QUIZ_CONFIG.category}` +
  `&difficulty=${QUIZ_CONFIG.difficulty}` +
  `&type=multiple`

interface OpenTdbResult {
  question: string
  correct_answer: string
  incorrect_answers: string[]
}

interface OpenTdbResponse {
  response_code: number
  results: OpenTdbResult[]
}

const RESPONSE_MESSAGES: Record<number, string> = {
  1: 'Not enough questions for this category/difficulty.',
  2: 'Invalid request parameters.',
  5: 'Too many requests. Please wait a few seconds and try again.',
}

function decodeHtml(s: string): string {
  const el = document.createElement('textarea')
  el.innerHTML = s
  return el.value
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
      ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export async function loadQuestions(): Promise<Question[]> {
  const res = await fetch(API_URL)
  if (!res.ok) throw new Error(`Failed to load questions (HTTP ${res.status}).`)

  const data: OpenTdbResponse = await res.json()
  if (data.response_code !== 0) {
    throw new Error(
      RESPONSE_MESSAGES[data.response_code] ??
      'Failed to load questions from the server.',
    )
  }

  return data.results.map((r, i) => {
    const correct = decodeHtml(r.correct_answer)
    const options = shuffle([correct, ...r.incorrect_answers.map(decodeHtml)])
    return {
      id: i + 1,
      question: decodeHtml(r.question),
      options,
      answer: options.indexOf(correct),
    }
  })
}
