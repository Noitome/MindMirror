import React, { useCallback, useState } from 'react'
import ReactFlow, {
  Background,
  Controls,
  applyEdgeChanges,
  applyNodeChanges
} from 'reactflow'
import 'reactflow/dist/style.css'
import TaskNode from './TaskNode'
import { useMindMapStore } from '../store/mindMapStore'
import DependencyEdge from './edges/DependencyEdge'
import SequentialEdge from './edges/SequentialEdge'
import RelatedEdge from './edges/RelatedEdge'

const nodeTypes = {
  task: TaskNode
}

const edgeTypes = {
  dependency: DependencyEdge,
  sequential: SequentialEdge,
  related: RelatedEdge
}

const MindMap = ({ linkMode, onLinkComplete }) => {
  const nodes = useMindMapStore(state => state.nodes)
  const edges = useMindMapStore(state => state.edges)
  const updateNodes = useMindMapStore(state => state.updateNodes)
  const updateEdges = useMindMapStore(state => state.updateEdges)
  const addLink = useMindMapStore(state => state.addLink)
  const updateLinkType = useMindMapStore(state => state.updateLinkType)
  const deleteLink = useMindMapStore(state => state.deleteLink)
  const [linkSource, setLinkSource] = useState(null)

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

  const onNodeClick = useCallback((_, node) => {
    if (!linkMode) return
    if (!linkSource) {
      setLinkSource(node.id)
    } else {
      if (linkSource !== node.id) {
        addLink(linkSource, node.id, 'related')
      }
      setLinkSource(null)
      onLinkComplete?.()
    }
  }, [linkMode, linkSource, addLink, onLinkComplete])

  const onEdgeClick = useCallback((_, edge) => {
    const action = window.prompt('Enter link type (dependency, sequential, related) or "delete"', edge.type)
    if (!action) return
    if (action === 'delete') {
      deleteLink(edge.id)
    } else if (['dependency', 'sequential', 'related'].includes(action)) {
      updateLinkType(edge.id, action)
    }
  }, [deleteLink, updateLinkType])

  return (
    <div style={{ width: '100%', height: 'calc(100vh - 60px)' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        onEdgeClick={onEdgeClick}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
      >
        <Background />
        <Controls />
        <svg>
          <defs>
            <marker
              id="dependency-arrow"
              markerWidth="10"
              markerHeight="10"
              refX="10"
              refY="5"
              orient="auto"
              markerUnits="strokeWidth"
            >
              <path d="M0,0 L10,5 L0,10 z" fill="#f44336" />
            </marker>
            <marker
              id="sequential-arrow"
              markerWidth="10"
              markerHeight="10"
              refX="10"
              refY="5"
              orient="auto"
              markerUnits="strokeWidth"
            >
              <path d="M0,0 L10,5 L0,10 z" fill="#2196F3" />
            </marker>
            <marker
              id="related-arrow"
              markerWidth="8"
              markerHeight="8"
              refX="4"
              refY="4"
              orient="auto"
            >
              <circle cx="4" cy="4" r="4" fill="#9E9E9E" />
            </marker>
          </defs>
        </svg>
      </ReactFlow>
    </div>
  )
}

export default MindMap
