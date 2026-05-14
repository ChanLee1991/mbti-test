import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import styles from './Home.module.css'

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className={styles.page}>
      <div className={styles.visual}>
        <img src="/images/hero.png" alt="MBTI" className={styles.heroImg} />
      </div>
      <h1 className={styles.title}>MBTI 人格测试</h1>
      <p className={styles.subtitle}>
        16 道题 · 2 个选项 · 发现你的人格类型
      </p>
      <button className={styles.startButton} onClick={() => navigate('/quiz')}>
        开始测试
        <ArrowRight size={18} />
      </button>
      <div className={styles.footer}>约 3 分钟 · 16 题简化版</div>
    </div>
  )
}
