import React, { useState } from 'react'
import { useMindMapStore } from '../store/mindMapStore'

const Notes = ({ taskId }) => {
  const [newNote, setNewNote] = useState('')
  const task = useMindMapStore(state => state.tasks[taskId])
  const addNote = useMindMapStore(state => state.addNote)

  if (!task) return null

  const handleAddNote = () => {
    if (!newNote.trim()) return
    addNote(taskId, newNote.trim())
    setNewNote('')
  }

  return (
    <div className="notes">
      <div className="notes-list">
        {task.runningInterval?.notes?.map(note => (
          <div key={note.id} className="note">
            {note.content}
          </div>
        ))}
      </div>
      <div className="add-note">
        <input
          value={newNote}
          onChange={e => setNewNote(e.target.value)}
          placeholder="Add a note..."
          onKeyPress={e => e.key === 'Enter' && handleAddNote()}
        />
        <button onClick={handleAddNote}>Add</button>
      </div>
    </div>
  )
}

export default Notes
