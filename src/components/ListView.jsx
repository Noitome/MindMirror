import React, { useState } from 'react'
import { useMindMapStore } from '../store/mindMapStore'
import Timer from './Timer'
import ReactMarkdown from 'react-markdown'

const ListView = () => {
  const nodes = useMindMapStore(state => state.nodes)
  const tasks = useMindMapStore(state => state.tasks)
  const [expandedTasks, setExpandedTasks] = useState({})

  const sortedTasks = React.useMemo(() => {
    return Object.entries(tasks)
      .map(([id, task]) => {
        const node = nodes.find(n => n.id === id)
        return {
          ...task,
          id,
          size: node ? (node.data?.width || 200) * (node.data?.height || 150) : 0
        }
      })
      .sort((a, b) => b.size - a.size)
  }, [nodes, tasks])

  const toggleNotes = (taskId) => {
    setExpandedTasks(prev => ({
      ...prev,
      [taskId]: !prev[taskId]
    }))
  }

  return (
    <div className="list-container">
      {sortedTasks.map(task => (
        <div key={task.id} className="list-item">
          <input
            value={task.name}
            onChange={e => useMindMapStore.getState().updateTaskName(task.id, e.target.value)}
            className="task-name"
            onFocus={(e) => e.target.select()}
          />
          <Timer taskId={task.id} />
          {(() => {
            const allNotes = [
              ...(task.intervals?.flatMap(i => i.notes || []) || []),
              ...(task.runningInterval?.notes || [])
            ]
            const latestNote = allNotes[allNotes.length - 1]
            return (
              latestNote && (
                <div className="notes-section">
                  {!expandedTasks[task.id] && (
                    <div className="note-summary" onClick={() => toggleNotes(task.id)}>
                      <small>{new Date(latestNote.createdAt).toLocaleString()}</small>
                      <ReactMarkdown>{latestNote.content.split('\n')[0]}</ReactMarkdown>
                    </div>
                  )}
                  <button onClick={() => toggleNotes(task.id)} className="view-more">
                    {expandedTasks[task.id] ? 'Hide' : 'View'} Notes
                  </button>
                  {expandedTasks[task.id] && (
                    <div className="notes-list">
                      {allNotes.map(note => (
                        <div key={note.id} className="note-item">
                          <small>{note.type === 'timer' ? 'Timer' : 'Note'} - {new Date(note.createdAt).toLocaleString()}</small>
                          <ReactMarkdown>{note.content}</ReactMarkdown>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )
            )
          })()}
        </div>
      ))}
    </div>
  )
}

export default ListView
