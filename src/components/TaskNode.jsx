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

  const [showModal, setShowModal] = useState(false)

  const priorityColors = {
    high: '#f44336',
    medium: '#ff9800',
    low: '#4CAF50'
  }

  return (
    <div
      className="task-node"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        border: `2px solid ${priorityColors[task.priority] || '#4CAF50'}`,
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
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
      <button
        onClick={(e) => {
          e.stopPropagation()
          setShowModal(true)
        }}
        style={{
          position: 'absolute',
          top: '5px',
          right: '5px',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer'
        }}
      >
        ⚙️
      </button>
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
      <Handle type="source" position={Position.Bottom} />
      {showModal && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          onClick={() => setShowModal(false)}
        >
          <div
            style={{
              background: '#fff',
              padding: '10px',
              borderRadius: '4px',
              width: '90%',
              maxWidth: '300px'
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ marginBottom: '8px' }}>
              <label>Priority: </label>
              <select
                value={task.priority}
                onChange={e => updateTaskAttributes(id, { priority: e.target.value })}
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
            <div style={{ marginBottom: '8px' }}>
              <label>Status: </label>
              <select
                value={task.status}
                onChange={e => updateTaskAttributes(id, { status: e.target.value })}
              >
                <option value="To-Do">To-Do</option>
                <option value="In-Progress">In-Progress</option>
                <option value="Done">Done</option>
              </select>
            </div>
            <div style={{ marginBottom: '8px' }}>
              <label>Category: </label>
              <input
                value={task.category}
                onChange={e => updateTaskAttributes(id, { category: e.target.value })}
              />
            </div>
            <div style={{ marginBottom: '8px' }}>
              <label>Due Date: </label>
              <input
                type="date"
                value={task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : ''}
                onChange={e => updateTaskAttributes(id, { dueDate: e.target.value ? new Date(e.target.value).toISOString() : null })}
              />
            </div>
            <div style={{ marginBottom: '8px' }}>
              <label>Notes: </label>
              <textarea
                value={task.notes}
                onChange={e => updateTaskAttributes(id, { notes: e.target.value })}
                rows={3}
                style={{ width: '100%' }}
              />
            </div>
            <button onClick={() => setShowModal(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default memo(TaskNode)
