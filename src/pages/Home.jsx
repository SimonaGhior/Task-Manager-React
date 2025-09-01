import React from "react"
import { Link } from "react-router-dom"
import { useTasks } from "../context/TaskContext"
import TaskCard from "../components/TaskCard"
import { AnimatePresence } from "framer-motion"
import styles from "../styles/Home.module.css"

export default function Home({ openModal }) {
  const { state } = useTasks()
  const total = state.tasks.length
  const active = state.tasks.filter((t) => t.status === "active").length
  const completed = state.tasks.filter((t) => t.status === "completed").length
  const deleted = state.tasks.filter((t) => t.status === "deleted").length

  // Sort tasks: active first, then completed, excluding deleted
  const visibleTasks = state.tasks
    .filter((t) => t.status !== "deleted")
    .sort((a, b) => {
      if (a.status === b.status) return 0
      return a.status === "active" ? -1 : 1
    })

  return (
    <div className={styles.homeContainer}>
      <header className={styles.header}>
        <h1 className={styles.title}>Smart Task Flow</h1>
        <div className={styles.statsAndLink}>
          <div className={styles.statsCard}>
            <p>
              Total: <span>{total}</span> • Active: <span>{active}</span> •
              Completed: <span>{completed}</span> • Deleted:{" "}
              <span>{deleted}</span>
            </p>
          </div>
          <Link to="/" className={styles.navButton}>
            View All Tasks
          </Link>
        </div>
      </header>

      <div className={styles.tasksContainer}>
        <h2 className={styles.sectionTitle}>Your Tasks</h2>
        <div className={styles.tasksGrid}>
          <AnimatePresence>
            {visibleTasks.map((task) => (
              <TaskCard openModal={openModal} key={task.id} task={task} />
            ))}
          </AnimatePresence>
        </div>
      </div>

      <div className={styles.instructions}>
        <p>
          Click the "+" button or "Add Task" in the menu to create new tasks.
        </p>
      </div>
    </div>
  )
}
