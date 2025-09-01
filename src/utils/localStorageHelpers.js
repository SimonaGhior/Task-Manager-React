// src/utils/localStorageHelpers.js
const KEY = "smart_task_flow_v1"

export function loadTasks() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch (e) {
    return null
  }
}

export function saveTasks(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch (e) {}
}
