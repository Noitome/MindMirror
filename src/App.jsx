import React, { useState, useRef } from 'react'
import MindMap from './components/MindMap'
import ListView from './components/ListView'
import RealityView from './components/RealityView'
import { useMindMapStore } from './store/mindMapStore'

const App = () => {
  const [viewMode, setViewMode] = useState('split')
  const addTask = useMindMapStore(state => state.addTask)
  const addNode = useMindMapStore(state => state.addNode)
  const exportCSV = useMindMapStore(state => state.exportCSV)
  const exportJSON = useMindMapStore(state => state.exportJSON)
  const importJSON = useMindMapStore(state => state.importJSON)
  const importCSV = useMindMapStore(state => state.importCSV)

  const jsonInputRef = useRef(null)
  const csvInputRef = useRef(null)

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

  const handleImportJSON = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => {
        try {
          importJSON(JSON.parse(reader.result))
        } catch (err) {
          console.error('Invalid JSON file', err)
        }
      }
      reader.readAsText(file)
    }
    e.target.value = ''
  }

  const handleImportCSV = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => {
        importCSV(reader.result)
      }
      reader.readAsText(file)
    }
    e.target.value = ''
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
        <button onClick={exportCSV}>Export CSV</button>
        <button onClick={exportJSON}>Export JSON</button>
        <button onClick={() => jsonInputRef.current.click()}>Import JSON</button>
        <button onClick={() => csvInputRef.current.click()}>Import CSV</button>
        <button onClick={toggleViewMode}>
          Switch View: {viewMode}
        </button>
        <input
          type="file"
          accept="application/json"
          ref={jsonInputRef}
          onChange={handleImportJSON}
          style={{ display: 'none' }}
        />
        <input
          type="file"
          accept=".csv"
          ref={csvInputRef}
          onChange={handleImportCSV}
          style={{ display: 'none' }}
        />
      </div>
      <div className={`views-container ${viewMode}`}>
        <div className="mind-map-view">
          <h2>Mind Map</h2>
          <MindMap />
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
