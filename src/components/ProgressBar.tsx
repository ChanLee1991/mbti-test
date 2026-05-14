import styles from './ProgressBar.module.css'

interface Props {
  current: number
  total: number
}

export default function ProgressBar({ current, total }: Props) {
  const percent = Math.min((current / total) * 100, 100)

  return (
    <div className={styles.progressContainer}>
      <div
        className={styles.progressBar}
        style={{ width: `${percent}%` }}
      />
    </div>
  )
}
