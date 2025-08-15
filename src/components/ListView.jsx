import React from 'react'
import { useMindMapStore } from '../store/mindMapStore'
import Timer from './Timer'
import { useState } from 'react'

const ListView = () => {
  const nodes = useMindMapStore(state => state.nodes)
  const tasks = useMindMapStore(state => state.tasks)
  const [expandedTasks, setExpandedTasks] = useState({})
  const [sortBy, setSortBy] = useState('size')

  const sortedTasks = React.useMemo(() => {
    const priorityOrder = { High: 3, Medium: 2, Low: 1 }
    const statusOrder = { 'To-Do': 1, 'In-Progress': 2, Done: 3 }

    return Object.entries(tasks)
      .map(([id, task]) => {
        const node = nodes.find(n => n.id === id)
        return {
          ...task,
          id,
          size: node ? (node.data?.width || 200) * (node.data?.height || 150) : 0
        }
      })
      .sort((a, b) => {
        if (sortBy === 'priority') {
          return (priorityOrder[b.priority] || 0) - (priorityOrder[a.priority] || 0)
        }
        if (sortBy === 'status') {
          return (statusOrder[a.status] || 0) - (statusOrder[b.status] || 0)
        }
        return b.size - a.size
      })
  }, [nodes, tasks, sortBy])

  const toggleNotes = (taskId) => {
    setExpandedTasks(prev => ({
      ...prev,
      [taskId]: !prev[taskId]
    }))
  }

  return (
    <div className="list-container">
      <div className="sort-controls">
        Sort by:
        <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="size">Node Size</option>
          <option value="priority">Priority</option>
          <option value="status">Status</option>
        </select>
      </div>
      {sortedTasks.map(task => (
        <div key={task.id} className="list-item">
          <input
            value={task.name}
            onChange={e => useMindMapStore.getState().updateTaskName(task.id, e.target.value)}
            className="task-name"
            onFocus={(e) => e.target.select()}
          />
          <Timer taskId={task.id} />
          <span style={{ marginLeft: '10px' }}>{task.priority}</span>
          <span style={{ marginLeft: '10px' }}>{task.status}</span>
          {task.intervals && task.intervals.length > 0 && (
            <button
              onClick={() => toggleNotes(task.id)}
              className="view-more"
            >
              {expandedTasks[task.id] ? 'Hide' : 'View'} Notes
            </button>
          )}
          {expandedTasks[task.id] && (
            <div className="notes-list">
              {task.intervals.map(interval => (
                interval.notes?.map(note => (
                  <div key={note.id} className="note-item">
                    <small>{new Date(note.createdAt).toLocaleString()}</small>
                    <p>{note.content}</p>
                  </div>
                ))
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default ListView
