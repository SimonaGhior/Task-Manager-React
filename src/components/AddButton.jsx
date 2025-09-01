import styles from "../styles/AddButton.module.css"

export default function AddButton({ openModal }) {
  return (
    <button
      className={styles.btn}
      onClick={() => openModal({ open: true, mode: "create", taskId: null })}
    >
      +
    </button>
  )
}
