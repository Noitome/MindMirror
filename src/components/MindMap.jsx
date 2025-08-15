import React, { useCallback } from 'react'
import ReactFlow, { 
  Background,
  Controls,
  applyEdgeChanges,
  applyNodeChanges
} from 'reactflow'
import 'reactflow/dist/style.css'
import TaskNode from './TaskNode'
import { useMindMapStore } from '../store/mindMapStore'

const nodeTypes = {
  task: TaskNode
}

const MindMap = () => {
  const nodes = useMindMapStore(state => state.nodes)
  const edges = useMindMapStore(state => state.edges)
  const updateNodes = useMindMapStore(state => state.updateNodes)
  const updateEdges = useMindMapStore(state => state.updateEdges)

  const onNodesChange = useCallback(
    (changes) => {
      const updatedNodes = applyNodeChanges(changes, nodes)
      updateNodes(updatedNodes)
    },
    [nodes, updateNodes]
  )

  const onEdgesChange = useCallback(
    (changes) => {
      const updatedEdges = applyEdgeChanges(changes, edges)
      updateEdges(updatedEdges)
    },
    [edges, updateEdges]
  )

  return (
    <div style={{ width: '100%', height: 'calc(100vh - 60px)' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  )
}

export default MindMap
