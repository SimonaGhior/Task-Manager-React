import React from "react"
import { useTasks } from "../context/TaskContext"
import TaskCard from "../components/TaskCard"
import { AnimatePresence } from "framer-motion"

export default function CompletedTasks({ openModal }) {
  const { state } = useTasks()
  const visible = state.tasks.filter((t) => t.status === "completed")
  return (
    <AnimatePresence>
      {visible.map((task) => (
        <TaskCard openModal={openModal} key={task.id} task={task} />
      ))}
    </AnimatePresence>
  )
}
