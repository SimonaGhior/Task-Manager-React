// src/context/TaskContext.jsx
import React, { createContext, useContext, useEffect, useReducer } from "react"
import { loadTasks, saveTasks } from "../utils/localStorageHelpers"
import tasksSeed from "../data/tasks.json"
import { v4 as uuid } from "uuid"

const TaskContext = createContext()

function parseSeed(seed) {
  return seed.map((t) => ({
    id: t.id ?? uuid(),
    title: t.title,
    description: t.description ?? "",
    status: t.status ?? "active",
    createdAt: t.createdAt ? Date.parse(t.createdAt) : Date.now(),
    deadline: t.deadline ?? null,
    deletedAt: t.deletedAt ? Date.parse(t.deletedAt) : null,
    deletedTTL: t.deletedAt ? 7 * 24 * 60 * 60 * 1000 : null,
  }))
}

const initial = loadTasks() || { tasks: parseSeed(tasksSeed) }

function reducer(state, action) {
  switch (action.type) {
    case "ADD":
      return { ...state, tasks: [action.payload, ...state.tasks] }
    case "UPDATE":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.id ? { ...t, ...action.payload } : t
        ),
      }
    case "DELETE":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.id
            ? {
                ...t,
                status: "deleted",
                deletedAt: Date.now(),
                deletedTTL: action.ttl || 7 * 24 * 60 * 60 * 1000,
              }
            : t
        ),
      }
    case "RESTORE":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.id
            ? { ...t, status: "active", deletedAt: null, deletedTTL: null }
            : t
        ),
      }
    case "PERMA_REMOVE":
      return { ...state, tasks: state.tasks.filter((t) => t.id !== action.id) }
    case "BULK_CLEAN_EXPIRED": {
      const now = Date.now()
      return {
        ...state,
        tasks: state.tasks.filter(
          (t) =>
            !(
              t.status === "deleted" &&
              t.deletedAt &&
              now - t.deletedAt >= t.deletedTTL
            )
        ),
      }
    }
    default:
      return state
  }
}

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initial)

  useEffect(() => {
    saveTasks(state)
  }, [state])

  useEffect(() => {
    const id = setInterval(
      () => dispatch({ type: "BULK_CLEAN_EXPIRED" }),
      60 * 60 * 1000
    )
    return () => clearInterval(id)
  }, [])

  const actions = {
    add: (task) => {
      const payload = {
        id: uuid(),
        title: task.title || "Untitled",
        description: task.description || "",
        status: task.status || "active",
        createdAt: Date.now(),
        deadline: task.deadline || null,
        deletedAt: null,
        deletedTTL: null,
      }
      dispatch({ type: "ADD", payload })
    },
    update: (id, payload) => dispatch({ type: "UPDATE", id, payload }),
    remove: (id, ttl) => dispatch({ type: "DELETE", id, ttl }),
    restore: (id) => dispatch({ type: "RESTORE", id }),
    permaRemove: (id) => dispatch({ type: "PERMA_REMOVE", id }),
  }

  return (
    <TaskContext.Provider value={{ state, actions }}>
      {children}
    </TaskContext.Provider>
  )
}

export const useTasks = () => useContext(TaskContext)
