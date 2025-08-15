import React, { memo, useMemo } from 'react'
import { Handle, Position } from 'reactflow'
import { NodeResizer } from '@reactflow/node-resizer'
import '@reactflow/node-resizer/dist/style.css'
import Timer from './Timer'
import { useMindMapStore } from '../store/mindMapStore'

const TaskNode = ({ id, data, selected }) => {
  const updateTaskName = useMindMapStore(state => state.updateTaskName)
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

  return (
    <div 
      className="task-node" 
      style={{ 
        width: '100%', 
        height: '100%',
        position: 'relative',
        border: '2px solid #4CAF50',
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
    </div>
  )
}

export default memo(TaskNode)
