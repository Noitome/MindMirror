import React, { useState } from 'react'
import MindMap from './components/MindMap'
import ListView from './components/ListView'
import RealityView from './components/RealityView'
import { useMindMapStore } from './store/mindMapStore'

const App = () => {
  const [viewMode, setViewMode] = useState('split')
  const [linkMode, setLinkMode] = useState(false)
  const addTask = useMindMapStore(state => state.addTask)
  const addNode = useMindMapStore(state => state.addNode)
  const exportData = useMindMapStore(state => state.exportData)

  const handleAddTask = () => {
    const id = `task-${Date.now()}`
    
    // First add the task to the store
    addTask(id, 'New Task')
    
    // Then add the node
    addNode({
      id,
      type: 'task',
      position: { x: Math.random() * 300, y: Math.random() * 300 },
      data: { 
        name: 'New Task',
        width: 200,  
        height: 150  
      }
    })
  }

  const toggleViewMode = () => {
    const modes = ['split', 'row', 'column']
    const currentIndex = modes.indexOf(viewMode)
    const nextIndex = (currentIndex + 1) % modes.length
    setViewMode(modes[nextIndex])
  }

  return (
    <div className="app">
      <div className="toolbar">
        <button onClick={handleAddTask}>Add Task</button>
        <button onClick={exportData}>Export CSV</button>
        <button onClick={toggleViewMode}>
          Switch View: {viewMode}
        </button>
        <button onClick={() => setLinkMode(!linkMode)}>
          {linkMode ? 'Cancel Link' : 'Link Tasks'}
        </button>
      </div>
      <div className={`views-container ${viewMode}`}>
        <div className="mind-map-view">
          <h2>Mind Map</h2>
          <MindMap linkMode={linkMode} onLinkComplete={() => setLinkMode(false)} />
        </div>
        <div className="list-view">
          <h2>Task List</h2>
          <ListView />
        </div>
        <div className="reality-view">
          <h2>Reality Mirror</h2>
          <RealityView />
        </div>
      </div>
    </div>
  )
}

export default App
