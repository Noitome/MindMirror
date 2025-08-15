import React, { useState } from 'react'
import { useMindMapStore } from '../store/mindMapStore'

const TimeAdjuster = ({ taskId }) => {
  const [adjustment, setAdjustment] = useState('')
  const [note, setNote] = useState('')
  const task = useMindMapStore(state => state.tasks[taskId])

  const handleAdjust = (type) => {
    if (!adjustment || !note) {
      alert('Please provide both adjustment amount and reason')
      return
    }
    const seconds = parseInt(adjustment) * 60 // Convert to seconds
    useMindMapStore.getState().adjustTime(taskId, type === 'add' ? seconds : -seconds, note)
    setAdjustment('')
    setNote('')
  }

  return (
    <div className="time-adjuster">
      <input
        type="number"
        value={adjustment}
        onChange={e => setAdjustment(e.target.value)}
        placeholder="Minutes"
        className="time-input"
      />
      <input
        value={note}
        onChange={e => setNote(e.target.value)}
        placeholder="Reason for adjustment"
        className="note-input"
      />
      <div className="adjuster-buttons">
        <button onClick={() => handleAdjust('add')} className="secondary">Add Time</button>
        <button onClick={() => handleAdjust('subtract')} className="secondary">Subtract Time</button>
      </div>
    </div>
  )
}

export default TimeAdjuster
