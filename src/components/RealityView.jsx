import React, { useEffect, useRef } from 'react'
import { useMindMapStore } from '../store/mindMapStore'

const RealityView = () => {
  const canvasRef = useRef(null)
  const tasks = useMindMapStore(state => state.tasks)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const width = canvas.width
    const height = canvas.height

    ctx.clearRect(0, 0, width, height)
    const totalTime = Object.values(tasks).reduce((sum, task) => sum + task.timeSpent, 0)
    if (totalTime === 0) return

    const centerX = width / 2
    const centerY = height / 2
    let angle = 0
    const baseRadius = Math.min(width, height) * 0.3

    Object.values(tasks).forEach(task => {
      const timeRatio = task.timeSpent / totalTime
      const radius = baseRadius * Math.sqrt(timeRatio) * 2
      const fontSize = Math.max(12, radius * 0.3) // Adjusted font scaling

      const x = centerX + Math.cos(angle) * baseRadius
      const y = centerY + Math.sin(angle) * baseRadius

      // Draw circle
      ctx.beginPath()
      ctx.arc(x, y, radius, 0, Math.PI * 2)
      ctx.fillStyle = `hsla(${Math.random() * 360}, 70%, 70%, 0.6)`
      ctx.fill()
      ctx.strokeStyle = '#333'
      ctx.stroke()

      // Draw text with dynamic sizing
      ctx.fillStyle = '#000'
      ctx.font = `bold ${fontSize}px Arial`
      ctx.textAlign = 'center'
      ctx.fillText(task.name, x, y)
      ctx.font = `${fontSize * 0.8}px Arial`
      ctx.fillText(`${Math.round(task.timeSpent / 60)}min`, x, y + fontSize * 1.2)
      
      angle += Math.PI * 2 / Object.keys(tasks).length
    })
  }, [tasks])

  return <canvas ref={canvasRef} width={600} height={600} className="reality-canvas" />
}

export default RealityView
