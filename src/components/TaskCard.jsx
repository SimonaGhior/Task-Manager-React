import React from "react"
import styles from "../styles/TaskCard.module.css"
import { motion } from "framer-motion"
import { useTasks } from "../context/TaskContext"

export default function TaskCard({ task, openModal }) {
  const { actions } = useTasks()

  function onToggleComplete() {
    const newStatus = task.status === "completed" ? "active" : "completed"
    actions.update(task.id, { status: newStatus })
  }

  function onDelete() {
    actions.remove(task.id)
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className={styles.card}
    >
      <div className={styles.header}>
        <div className={styles.title}>{task.title}</div>
        <div className={styles.badges}>
          <button
            className={styles.icon}
            onClick={() =>
              openModal({ open: true, mode: "edit", taskId: task.id })
            }
          >
            ✏️
          </button>
          {task.status !== "deleted" && (
            <button className={styles.icon} onClick={onToggleComplete}>
              {task.status === "completed" ? "↺" : "✅"}
            </button>
          )}
          {task.status !== "deleted" && (
            <button className={styles.iconDelete} onClick={onDelete}>
              🗑️
            </button>
          )}
        </div>
      </div>

      <div className={styles.desc}>{task.description}</div>

      <div className={styles.footer}>
        <div className={styles.meta}>
          {task.status === "deleted" ? (
            <span className={styles.tagDeleted}>Deleted</span>
          ) : (
            <span className={styles.tag}>{task.status}</span>
          )}
        </div>
        <div>
          <div className={styles.deadline}>
            {task.deadline ? `Due: ${task.deadline}` : ""}
          </div>
          <div className={styles.date}>
            {new Date(task.createdAt).toLocaleDateString()}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
