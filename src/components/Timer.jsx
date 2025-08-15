import React, { useEffect } from 'react'
import { useMindMapStore } from '../store/mindMapStore'

const Timer = ({ taskId }) => {
  const task = useMindMapStore(state => state.tasks[taskId])
  const updateRunningTime = useMindMapStore(state => state.updateRunningTime)
  const startTimer = useMindMapStore(state => state.startTimer)
  const stopTimer = useMindMapStore(state => state.stopTimer)

  useEffect(() => {
    let interval
    if (task?.isRunning) {
      interval = setInterval(() => {
        updateRunningTime(taskId)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [task?.isRunning, taskId, updateRunningTime])

  if (!task) return null

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    const s = seconds % 60
    return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  return (
    <div className="timer">
      <span>{formatTime(task.timeSpent)}</span>
      <button
        onClick={() => {
          if (task.isRunning) {
            stopTimer(taskId)
          } else {
            startTimer(taskId)
          }
        }}
        className={task.isRunning ? 'running' : ''}
      >
        {task.isRunning ? '⏸ Stop' : '▶ Start'}
      </button>
    </div>
  )
}

export default Timer
