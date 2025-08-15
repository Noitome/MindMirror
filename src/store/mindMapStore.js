import { create } from 'zustand'
import { format } from 'date-fns'

const STORAGE_KEY = 'mindmap-data'

const getInitialState = () => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch (e) {
        console.error('Failed to parse saved state', e)
      }
    }
  }
  return { nodes: [], edges: [], tasks: {} }
}

export const useMindMapStore = create((set, get) => ({
  ...getInitialState(),
  
  addNote: (taskId, content) => {
    set(state => {
      const task = state.tasks[taskId]
      if (!task) return state

      const note = {
        id: Date.now(),
        content,
        createdAt: Date.now(),
        type: 'note'
      }

      // If there's no running interval, create one
      const runningInterval = task.runningInterval || {
        start: Date.now(),
        notes: []
      }

      return {
        tasks: {
          ...state.tasks,
          [taskId]: {
            ...task,
            runningInterval: {
              ...runningInterval,
              notes: [...(runningInterval.notes || []), note]
            }
          }
        }
      }
    })
  },

  startTimer: (taskId) => {
    set(state => {
      const now = Date.now()
      return {
        tasks: {
          ...state.tasks,
          [taskId]: {
            ...state.tasks[taskId],
            isRunning: true,
            startTime: now,
            runningInterval: {
              start: now,
              notes: []
            }
          }
        }
      }
    })
  },

  stopTimer: (taskId) => {
    set(state => {
      const task = state.tasks[taskId]
      if (!task?.isRunning) return state

      const now = Date.now()
      const elapsed = Math.floor((now - task.startTime) / 1000)

      return {
        tasks: {
          ...state.tasks,
          [taskId]: {
            ...task,
            isRunning: false,
            timeSpent: task.timeSpent + elapsed,
            intervals: [...(task.intervals || []), {
              ...task.runningInterval,
              end: now,
              duration: elapsed
            }],
            runningInterval: null,
            lastWorkedOn: now
          }
        }
      }
    })
  },

  updateRunningTime: (taskId) => {
    set(state => {
      const task = state.tasks[taskId]
      if (!task?.isRunning) return state

      const now = Date.now()
      const elapsed = Math.floor((now - task.startTime) / 1000)
      
      return {
        tasks: {
          ...state.tasks,
          [taskId]: {
            ...task,
            timeSpent: task.timeSpent + elapsed,
            startTime: now
          }
        }
      }
    })
  },

  adjustTime: (taskId, adjustment, note) => {
    set(state => {
      const task = state.tasks[taskId]
      if (!task) return state

      const now = Date.now()
      const newTimeSpent = task.timeSpent + adjustment
      
      // Create a new interval for the adjustment
      const adjustmentInterval = {
        start: now - Math.abs(adjustment),
        end: now,
        duration: Math.abs(adjustment),
        notes: note ? [{ content: note, createdAt: now }] : [],
        isAdjustment: adjustment < 0
      }

      return {
        tasks: {
          ...state.tasks,
          [taskId]: {
            ...task,
            timeSpent: newTimeSpent,
            intervals: [...(task.intervals || []), adjustmentInterval],
            runningInterval: task.isRunning ? {
              ...task.runningInterval,
              start: now
            } : null,
            lastWorkedOn: now
          }
        }
      }
    })
  },

  updateNodes: (newNodes) => {
    set({ nodes: newNodes })
  },

  addNode: (newNode) => {
    set(state => ({
      nodes: [...state.nodes, newNode]
    }))
  },

  updateEdges: (edges) => {
    set({ edges })
  },

  updateTaskName: (id, name) => {
    set(state => {
      // Check for existing task with the same name
      const existingTask = Object.values(state.tasks).find(task => task.name === name)
      let newName = name
      let counter = 2
      
      while (existingTask) {
        newName = `${name} (${counter})`
        counter++
        existingTask = Object.values(state.tasks).find(task => task.name === newName)
      }

      const updatedTasks = {
        ...state.tasks,
        [id]: {
          ...state.tasks[id],
          name: newName
        }
      }

      const updatedNodes = state.nodes.map(node => 
        node.id === id 
          ? { ...node, data: { ...node.data, name: newName } }
          : node
      )

      return {
        tasks: updatedTasks,
        nodes: updatedNodes
      }
    })
  },

  addTask: (id, name) => {
    set(state => {
      // Check for existing task with the same name
      const existingTask = Object.values(state.tasks).find(task => task.name === name)
      let newName = name
      let counter = 2
      
      while (existingTask) {
        newName = `${name} (${counter})`
        counter++
        existingTask = Object.values(state.tasks).find(task => task.name === newName)
      }

      return {
        tasks: {
          ...state.tasks,
          [id]: {
            id,
            name: newName,
            timeSpent: 0,
            isRunning: false,
            startTime: null,
            intervals: [],
            runningInterval: null,
            createdAt: Date.now(),
            lastWorkedOn: null
          }
        }
      }
    })
  },

  importJSON: (data) => {
    set({
      nodes: data.nodes || [],
      edges: data.edges || [],
      tasks: data.tasks || {}
    })
  },

  exportJSON: () => {
    const data = { nodes: get().nodes, edges: get().edges, tasks: get().tasks }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `mindmap_backup_${format(new Date(), 'yyyyMMdd_HHmmss')}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  },

  importCSV: (csvText) => {
    const lines = csvText.trim().split('\n').slice(1)
    lines.forEach((line, idx) => {
      const [name, timeStr] = line.split(',')
      if (!name) return
      const id = `task-${Date.now()}-${idx}`
      const { addTask, addNode } = get()
      addTask(id, name.trim())
      const finalName = get().tasks[id].name
      addNode({
        id,
        type: 'task',
        position: { x: Math.random() * 300, y: Math.random() * 300 },
        data: { name: finalName, width: 200, height: 150 }
      })
      const [h, m, s] = timeStr.split(':').map(Number)
      const seconds = h * 3600 + m * 60 + s
      set(state => ({
        tasks: {
          ...state.tasks,
          [id]: { ...state.tasks[id], timeSpent: seconds }
        }
      }))
    })
  },

  exportCSV: () => {
    const { tasks } = get()
    const rows = [
      ['Task Name', 'Start Time', 'End Time', 'Duration', 'Notes', 'Type']
    ]

    Object.values(tasks).forEach(task => {
      task.intervals.forEach(interval => {
        rows.push([
          task.name,
          format(interval.start, 'yyyy-MM-dd HH:mm:ss'),
          interval.end ? format(interval.end, 'yyyy-MM-dd HH:mm:ss') : 'Running',
          interval.duration ? `${Math.floor(interval.duration / 3600)}:${Math.floor((interval.duration % 3600) / 60)}:${interval.duration % 60}` : '',
          interval.notes?.map(n => n.content).join(' | ') || '',
          interval.isAdjustment ? 'Adjustment' : 'Timer'
        ])
      })
    })

    const csvContent = rows.map(row => row.join(',')).join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `mindmap_export_${format(new Date(), 'yyyyMMdd_HHmmss')}.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }
}))

if (typeof window !== 'undefined') {
  useMindMapStore.subscribe(
    state => {
      const { nodes, edges, tasks } = state
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ nodes, edges, tasks }))
    },
    state => ({ nodes: state.nodes, edges: state.edges, tasks: state.tasks })
  )
}
