import { BezierEdge } from 'reactflow'

const SequentialEdge = (props) => (
  <BezierEdge
    {...props}
    style={{ stroke: '#2196F3' }}
    markerEnd="url(#sequential-arrow)"
  />
)

export default SequentialEdge
