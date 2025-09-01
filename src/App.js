import React, { useState } from "react"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import AddButton from "./components/AddButton"
import Modal from "./components/Modal"

import Home from "./pages/Home"
import AllTasks from "./pages/AllTasks"
import ActiveTasks from "./pages/ActiveTasks"
import CompletedTasks from "./pages/CompletedTasks"
import RecycleBin from "./pages/RecycleBin"

import "./styles/global.css"
import styles from "./styles/App.module.css"

export default function App() {
  const [modalConfig, setModalConfig] = useState({
    open: false,
    mode: "create",
    taskId: null,
  })

  return (
    <div className="app-container">
      <Router>
        <Navbar openModal={setModalConfig} />

        <div className={styles.view}>
          <Routes>
            <Route path="/" element={<Home openModal={setModalConfig} />} />

            <Route
              path="/all"
              element={<AllTasks openModal={setModalConfig} />}
            />
            <Route
              path="/active"
              element={<ActiveTasks openModal={setModalConfig} />}
            />
            <Route
              path="/completed"
              element={<CompletedTasks openModal={setModalConfig} />}
            />
            <Route path="/deleted" element={<RecycleBin />} />

            <Route path="*" element={<AllTasks openModal={setModalConfig} />} />
          </Routes>
        </div>

        <AddButton openModal={setModalConfig} />
        <Modal config={modalConfig} setConfig={setModalConfig} />
      </Router>
    </div>
  )
}
