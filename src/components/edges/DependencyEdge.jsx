import { BezierEdge } from 'reactflow'

const DependencyEdge = (props) => (
  <BezierEdge
    {...props}
    style={{ stroke: '#f44336' }}
    markerEnd="url(#dependency-arrow)"
  />
)

export default DependencyEdge
