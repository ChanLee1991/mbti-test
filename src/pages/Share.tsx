import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft, Sparkles } from 'lucide-react'
import type { MBTIResult } from '../types'
import styles from './Share.module.css'

export default function Share() {
  const navigate = useNavigate()
  const location = useLocation()
  const [result, setResult] = useState<MBTIResult | null>(null)

  useEffect(() => {
    const data = (location.state as { result?: MBTIResult } | null)?.result
    if (!data) {
      navigate('/result', { replace: true })
      return
    }
    setResult(data)
  }, [location.state, navigate])

  if (!result) return null

  return (
    <div className={styles.page}>
      <div className={styles.shareCard} id="share-card">
        <div className={styles.cardLabel}>MBTI 人格测试结果</div>
        <img
          src={result.image}
          alt={result.type}
          className={styles.charImg}
        />
        <div className={styles.cardType}>
          <Sparkles size={18} />
          {result.type}
        </div>
        <h1 className={styles.cardName}>{result.name}</h1>
        <p className={styles.cardTagline}>"{result.tagline}"</p>
        <div className={styles.cardDivider} />
        <p className={styles.cardDesc}>{result.desc}</p>
        <p className={styles.cardDesc}>
          <strong>适合角色：</strong>
          {result.role}
        </p>
        <p className={styles.cardDesc}>
          <strong>温和提醒：</strong>
          {result.reminder}
        </p>
        <div className={styles.cardFooter}>
          长按卡片可保存为图片 · 16 题简化版
        </div>
      </div>

      <div className={styles.actions}>
        <button className={styles.backButton} onClick={() => navigate('/result')}>
          <ArrowLeft size={18} />
          返回结果
        </button>
        <p className={styles.saveHint}>
          截屏后裁剪即可保存分享卡片
        </p>
      </div>
    </div>
  )
}
