import { BezierEdge } from 'reactflow'

const RelatedEdge = (props) => (
  <BezierEdge
    {...props}
    style={{ stroke: '#9E9E9E', strokeDasharray: '4 2' }}
    markerEnd="url(#related-arrow)"
  />
)

export default RelatedEdge
