import React, { useEffect, useState } from "react"
import { useTasks } from "../context/TaskContext"
import styles from "../styles/RecycleBin.module.css"

export default function RecycleBin() {
  const { state, actions } = useTasks()
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])

  const deleted = state.tasks
    .filter((t) => t.status === "deleted")
    .sort((a, b) => (b.deletedAt || 0) - (a.deletedAt || 0))

  function remainingDays(task) {
    if (!task.deletedAt || !task.deletedTTL) return null
    const left = task.deletedTTL - (now - task.deletedAt)
    if (left <= 0) return 0
    return Math.ceil(left / (24 * 60 * 60 * 1000))
  }

  return (
    <div className={styles.root}>
      <h1 className={styles.header}>Recycle Bin</h1>
      {deleted.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>🗑️</div>
          <div>Recycle Bin is empty</div>
        </div>
      ) : (
        <div className={styles.grid}>
          {deleted.map((t) => (
            <div key={t.id} className={styles.card}>
              <div className={styles.cardContent}>
                <div className={styles.title}>{t.title}</div>
                <div className={styles.desc}>
                  {t.description || "No description"}
                </div>
              </div>
              <div className={styles.footer}>
                <div className={styles.counter}>
                  {remainingDays(t)} day{remainingDays(t) !== 1 ? "s" : ""}{" "}
                  remaining
                </div>
                <div className={styles.actions}>
                  <button
                    className={styles.restore}
                    onClick={() => actions.restore(t.id)}
                  >
                    Restore
                  </button>
                  <button
                    className={styles.perma}
                    onClick={() => actions.permaRemove(t.id)}
                  >
                    Delete forever
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
