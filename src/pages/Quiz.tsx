import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { questions } from '../data/questions'
import { useQuizStore } from '../store/useQuizStore'
import ProgressBar from '../components/ProgressBar'
import styles from './Quiz.module.css'

export default function Quiz() {
  const navigate = useNavigate()
  const { currentQuestion, scores, answerQuestion, calculateResult } = useQuizStore()

  if (currentQuestion >= questions.length) {
    // 所有题目已完成，计算结果并跳转
    const type = calculateResult()
    navigate('/result', { replace: true })
    return null
  }

  const q = questions[currentQuestion]

  const handleAnswer = (letter: string) => {
    answerQuestion(q, letter)
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <button className={styles.backButton} onClick={() => navigate('/')}>
          <ArrowLeft size={18} />
          返回
        </button>
        <span className={styles.questionCount}>
          {currentQuestion + 1} / {questions.length}
        </span>
      </div>

      <div className={styles.progressWrap}>
        <ProgressBar current={currentQuestion + 1} total={questions.length} />
      </div>

      <div className={styles.questionCard}>
        <div className={styles.questionNumber}>第 {currentQuestion + 1} 题</div>
        <h2 className={styles.questionText}>{q.text}</h2>
      </div>

      <div className={styles.options}>
        <button
          className={styles.optionButton}
          onClick={() => handleAnswer(q.letterA)}
        >
          <span className={styles.optionLetter}>{q.letterA}</span>
          {q.optionA}
        </button>
        <button
          className={styles.optionButton}
          onClick={() => handleAnswer(q.letterB)}
        >
          <span className={styles.optionLetter}>{q.letterB}</span>
          {q.optionB}
        </button>
      </div>
    </div>
  )
}
