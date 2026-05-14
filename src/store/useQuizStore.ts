import { create } from 'zustand'
import type { Question } from '../types'
import { questions } from '../data/questions'

interface QuizState {
  scores: Record<string, number>
  currentQuestion: number
  lastAnswers: Record<string, string> // 每个维度最后一题的字母，用于平分决胜
  type: string | null

  answerQuestion: (q: Question, letter: string) => void
  calculateResult: () => string
  reset: () => void
}

const initialScores = () => ({
  E: 0, I: 0,
  S: 0, N: 0,
  T: 0, F: 0,
  J: 0, P: 0,
})

export const useQuizStore = create<QuizState>((set, get) => ({
  scores: initialScores(),
  currentQuestion: 0,
  lastAnswers: {},
  type: null,

  answerQuestion: (q: Question, letter: string) => {
    const state = get()
    const newScores = { ...state.scores, [letter]: state.scores[letter] + 1 }
    const newLastAnswers = { ...state.lastAnswers, [q.dimension]: letter }
    set({
      scores: newScores,
      currentQuestion: state.currentQuestion + 1,
      lastAnswers: newLastAnswers,
    })
  },

  calculateResult: () => {
    const { scores, lastAnswers } = get()

    const resolveDimension = (
      key1: string,
      key2: string,
    ): string => {
      if (scores[key1] > scores[key2]) return key1
      if (scores[key2] > scores[key1]) return key2
      // 平分时取该维度最后一个答案
      return lastAnswers[key1 + key2] || key1
    }

    const EI = resolveDimension('E', 'I')
    const SN = resolveDimension('S', 'N')
    const TF = resolveDimension('T', 'F')
    const JP = resolveDimension('J', 'P')

    const type = EI + SN + TF + JP
    set({ type })
    return type
  },

  reset: () => {
    set({
      scores: initialScores(),
      currentQuestion: 0,
      lastAnswers: {},
      type: null,
    })
  },
}))
