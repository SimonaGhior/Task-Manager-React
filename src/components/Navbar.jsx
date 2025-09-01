import React from "react"
import styles from "../styles/Navbar.module.css"
import { NavLink } from "react-router-dom"
import { useTasks } from "../context/TaskContext"

export default function Navbar({ openModal }) {
  const { state } = useTasks()
  const counts = {
    all: state.tasks.filter((t) => t.status !== "deleted").length,
    active: state.tasks.filter((t) => t.status === "active").length,
    completed: state.tasks.filter((t) => t.status === "completed").length,
    deleted: state.tasks.filter((t) => t.status === "deleted").length,
  }

  return (
    <nav className={styles.root}>
      <div className={styles.brand}>
        <div className={styles.logo}>🗂️</div>
        <div>
          <div className={styles.title}>Smart Task Flow</div>
          <div className={styles.subtitle}>
            mini task manager • localStorage
          </div>
        </div>
      </div>

      <div className={styles.tabs}>
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `${styles.tab} ${isActive ? styles.active : ""}`
          }
        >
          All ({counts.all})
        </NavLink>
        <NavLink
          to="/active"
          className={({ isActive }) =>
            `${styles.tab} ${isActive ? styles.active : ""}`
          }
        >
          Active ({counts.active})
        </NavLink>
        <NavLink
          to="/completed"
          className={({ isActive }) =>
            `${styles.tab} ${isActive ? styles.active : ""}`
          }
        >
          Completed ({counts.completed})
        </NavLink>
        <NavLink
          to="/deleted"
          className={({ isActive }) =>
            `${styles.tab} ${isActive ? styles.active : ""}`
          }
        >
          Recycle Bin ({counts.deleted})
        </NavLink>

        <button
          className={styles.addlink}
          onClick={() =>
            openModal({ open: true, mode: "create", taskId: null })
          }
        >
          + Add Task
        </button>
      </div>
    </nav>
  )
}
