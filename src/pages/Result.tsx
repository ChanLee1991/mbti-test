import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { RefreshCw, Share2, Sparkles } from 'lucide-react'
import { useQuizStore } from '../store/useQuizStore'
import { getResult } from '../data/results'
import type { MBTIResult } from '../types'
import styles from './Result.module.css'

export default function Result() {
  const navigate = useNavigate()
  const { type, reset } = useQuizStore()
  const [result, setResult] = useState<MBTIResult | null>(null)

  useEffect(() => {
    if (!type) {
      navigate('/', { replace: true })
      return
    }
    setResult(getResult(type))
  }, [type, navigate])

  if (!result) return null

  const handleRestart = () => {
    reset()
    navigate('/', { replace: true })
  }

  const handleShare = () => {
    navigate('/share', { state: { result } })
  }

  return (
    <div className={styles.page}>
      <div className={styles.resultCard}>
        <img
          src={result.image}
          alt={result.type}
          className={styles.charImg}
        />
        <div className={styles.typeBadge}>
          <Sparkles size={16} />
          {result.type}
        </div>
        <h1 className={styles.name}>{result.name}</h1>
        <p className={styles.tagline}>"{result.tagline}"</p>

        <div className={styles.divider} />

        <div className={styles.section}>
          <div className={styles.sectionTitle}>性格描述</div>
          <p className={styles.sectionText}>{result.desc}</p>
        </div>

        <div className={styles.section}>
          <div className={styles.sectionTitle}>适合角色</div>
          <p className={styles.sectionText}>{result.role}</p>
        </div>

        <div className={styles.section}>
          <div className={styles.sectionTitle}>温和提醒</div>
          <p className={styles.sectionText}>{result.reminder}</p>
        </div>
      </div>

      <div className={styles.actions}>
        <button className={styles.primaryButton} onClick={handleShare}>
          <Share2 size={18} />
          分享结果
        </button>
        <button className={styles.secondaryButton} onClick={handleRestart}>
          <RefreshCw size={18} />
          重新测试
        </button>
        <button className={styles.tertiaryButton} onClick={() => navigate('/')}>
          返回首页
        </button>
      </div>
    </div>
  )
}
