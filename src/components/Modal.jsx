import React, { useEffect, useState } from "react"
import styles from "../styles/Modal.module.css"
import { useTasks } from "../context/TaskContext"

export default function Modal({ config, setConfig }) {
  const { state, actions } = useTasks()
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "active",
    deadline: "",
    ttlDays: 7,
  })

  useEffect(() => {
    if (config.open && config.mode === "edit") {
      const t = state.tasks.find((x) => x.id === config.taskId)
      if (t)
        setForm({
          title: t.title,
          description: t.description || "",
          status: t.status || "active",
          deadline: t.deadline || "",
          ttlDays: t.deletedTTL
            ? Math.round(t.deletedTTL / (24 * 60 * 60 * 1000))
            : 7,
        })
    }
    if (config.open && config.mode === "create") {
      setForm({
        title: "",
        description: "",
        status: "active",
        deadline: "",
        ttlDays: 7,
      })
    }
  }, [config, state.tasks])

  if (!config.open) return null

  function close() {
    setConfig({ open: false, mode: "create", taskId: null })
  }

  function submit(e) {
    e.preventDefault()
    if (config.mode === "create") {
      actions.add({
        title: form.title,
        description: form.description,
        status: form.status,
        deadline: form.deadline || null,
      })
    } else {
      actions.update(config.taskId, {
        title: form.title,
        description: form.description,
        status: form.status,
        deadline: form.deadline || null,
      })
      if (form.status === "deleted") {
        actions.remove(config.taskId, form.ttlDays * 24 * 60 * 60 * 1000)
      }
    }
    close()
  }

  return (
    <div className={styles.overlay} onMouseDown={close}>
      <div className={styles.modal} onMouseDown={(e) => e.stopPropagation()}>
        <form onSubmit={submit} className={styles.form}>
          <div className={styles.head}>
            <h3>{config.mode === "create" ? "Create Task" : "Edit Task"}</h3>
            <button type="button" onClick={close} className={styles.close}>
              ✖
            </button>
          </div>

          <label className={styles.field}>
            <span>Title</span>
            <input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </label>

          <label className={styles.field}>
            <span>Description</span>
            <textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              rows={4}
            />
          </label>

          <label className={styles.fieldRow}>
            <div>
              <span>Status</span>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="deleted">Deleted</option>
              </select>
            </div>

            <div>
              <span>Deadline (optional)</span>
              <input
                type="date"
                value={form.deadline || ""}
                onChange={(e) => setForm({ ...form, deadline: e.target.value })}
              />
            </div>

            {form.status === "deleted" && (
              <div>
                <span>Days until permanent</span>
                <input
                  type="number"
                  min="1"
                  value={form.ttlDays}
                  onChange={(e) =>
                    setForm({ ...form, ttlDays: Number(e.target.value) })
                  }
                />
              </div>
            )}
          </label>

          <div className={styles.actions}>
            <button type="button" className={styles.cancel} onClick={close}>
              Cancel
            </button>
            <button type="submit" className={styles.save}>
              {config.mode === "create" ? "Create" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
