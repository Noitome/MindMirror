import React, { memo, useMemo, useState } from 'react'
import { Handle, Position } from 'reactflow'
import { NodeResizer } from '@reactflow/node-resizer'
import '@reactflow/node-resizer/dist/style.css'
import Timer from './Timer'
import { useMindMapStore } from '../store/mindMapStore'

const TaskNode = ({ id, data, selected }) => {
  const updateTaskName = useMindMapStore(state => state.updateTaskName)
  const updateTaskAttributes = useMindMapStore(state => state.updateTaskAttributes)
  const task = useMindMapStore(state => state.tasks[id])
  const [showEditor, setShowEditor] = useState(false)
  const [formState, setFormState] = useState({
    priority: task?.priority || 'Medium',
    status: task?.status || 'To-Do',
    category: task?.category || '',
    dueDate: task?.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : '',
    notes: task?.notes || ''
  })

  const handleNameChange = (e) => {
    updateTaskName(id, e.target.value)
  }

  const dynamicStyles = useMemo(() => {
    const width = data.width || 200
    const height = data.height || 150

    const nameFontSize = Math.max(10, Math.min(
      width * 0.1,
      height * 0.2,
      36
    ))

    const timerFontSize = nameFontSize * 0.6
    const inputPadding = Math.min(width * 0.05, 20)

    return {
      container: {
        padding: `${inputPadding}px`,
      },
      name: {
        fontSize: `${nameFontSize}px`,
        padding: `${inputPadding / 2}px`,
      },
      timer: {
        fontSize: `${timerFontSize}px`,
      }
    }
  }, [data.width, data.height])

  const priorityColors = {
    High: '#f44336',
    Medium: '#ff9800',
    Low: '#4CAF50'
  }

  const priorityBackgrounds = {
    High: '#ffebee',
    Medium: '#fff3e0',
    Low: '#e8f5e9'
  }

  const borderColor = priorityColors[task?.priority] || '#4CAF50'
  const backgroundColor = priorityBackgrounds[task?.priority] || '#fff'

  const openEditor = () => {
    setFormState({
      priority: task.priority,
      status: task.status,
      category: task.category,
      dueDate: task.dueDate ? new Date(task.dueDate).toISOString().slice(0,10) : '',
      notes: task.notes
    })
    setShowEditor(true)
  }

  const handleSave = () => {
    updateTaskAttributes(id, {
      priority: formState.priority,
      status: formState.status,
      category: formState.category,
      dueDate: formState.dueDate ? new Date(formState.dueDate).getTime() : null,
      notes: formState.notes
    })
    setShowEditor(false)
  }

  return (
    <div 
      className="task-node" 
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        border: `2px solid ${borderColor}`,
        borderRadius: '8px',
        boxShadow: `0 2px 4px ${borderColor}55`,
        backgroundColor,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        ...dynamicStyles.container
      }}
    >
      <NodeResizer 
        color="#4CAF50"
        isVisible={selected}
        minWidth={100}
        minHeight={100}
        handleStyle={{
          width: '10px',
          height: '10px',
          borderRadius: '50%',
          backgroundColor: '#4CAF50'
        }}
      />
      <Handle type="target" position={Position.Top} />
      <div 
        className="task-content" 
        style={{ 
          width: '100%', 
          textAlign: 'center',
        }}
      >
        <div className="task-metadata" style={{
          position: 'absolute',
          top: '10px',
          left: '10px',
          fontSize: '0.8em',
          color: '#666'
        }}>
          {new Date(task.createdAt).toLocaleDateString()}
          {task.lastWorkedOn && (
            <div style={{ fontSize: '0.7em' }}>
              Last worked on: {new Date(task.lastWorkedOn).toLocaleDateString()}
            </div>
          )}
        </div>
        <input
          value={data.name || ''}
          onChange={handleNameChange}
          className="task-name"
          style={{ 
            ...dynamicStyles.name,
            width: '100%',
            textAlign: 'center',
            border: 'none',
            background: 'transparent',
            fontWeight: 'bold',
            boxSizing: 'border-box'
          }}
          onFocus={(e) => e.target.select()}
          onMouseDown={(e) => {
            if (window.getSelection().toString() !== '') {
              e.stopPropagation()
            }
          }}
        />
        <div style={dynamicStyles.timer}>
          <Timer taskId={id} />
        </div>
      </div>
      <div style={{ position: 'absolute', top: '10px', right: '10px', color: borderColor, fontWeight: 'bold' }}>
        {task.priority}
      </div>
      <button
        onClick={openEditor}
        style={{ position: 'absolute', bottom: '10px', right: '10px', fontSize: '0.8em' }}
      >
        Edit
      </button>
      {showEditor && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 10
          }}
        >
          <div style={{ background: '#fff', padding: '10px', borderRadius: '8px', width: '90%', maxHeight: '90%', overflowY: 'auto' }}>
            <div>
              <label>Priority:
                <select value={formState.priority} onChange={e => setFormState({ ...formState, priority: e.target.value })}>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </label>
            </div>
            <div>
              <label>Status:
                <select value={formState.status} onChange={e => setFormState({ ...formState, status: e.target.value })}>
                  <option value="To-Do">To-Do</option>
                  <option value="In-Progress">In-Progress</option>
                  <option value="Done">Done</option>
                </select>
              </label>
            </div>
            <div>
              <label>Category:
                <input type="text" value={formState.category} onChange={e => setFormState({ ...formState, category: e.target.value })} />
              </label>
            </div>
            <div>
              <label>Due Date:
                <input type="date" value={formState.dueDate} onChange={e => setFormState({ ...formState, dueDate: e.target.value })} />
              </label>
            </div>
            <div>
              <label>Notes:
                <textarea value={formState.notes} onChange={e => setFormState({ ...formState, notes: e.target.value })} />
              </label>
            </div>
            <div style={{ marginTop: '10px', textAlign: 'right' }}>
              <button onClick={handleSave}>Save</button>
              <button onClick={() => setShowEditor(false)} style={{ marginLeft: '5px' }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
      <Handle type="source" position={Position.Bottom} />
    </div>
  )
}

export default memo(TaskNode)
