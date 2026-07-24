import { useCallback, useEffect, useRef } from 'react'

export default function ClickSpark({
  sparkColor = '#ffbd58',
  sparkSize = 11,
  sparkRadius = 26,
  sparkCount = 10,
  duration = 420,
  children,
}) {
  const canvasRef = useRef(null)
  const sparksRef = useRef([])

  useEffect(() => {
    const canvas = canvasRef.current
    const parent = canvas?.parentElement
    if (!canvas || !parent) return undefined
    let resizeFrame
    const resize = () => {
      cancelAnimationFrame(resizeFrame)
      resizeFrame = requestAnimationFrame(() => {
        const { width, height } = parent.getBoundingClientRect()
        const dpr = Math.min(window.devicePixelRatio || 1, 2)
        if (canvas.width === width * dpr && canvas.height === height * dpr) return
        canvas.width = width * dpr
        canvas.height = height * dpr
        canvas.style.width = `${width}px`
        canvas.style.height = `${height}px`
        canvas.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0)
      })
    }
    const observer = new ResizeObserver(resize)
    observer.observe(parent)
    resize()
    return () => { observer.disconnect(); cancelAnimationFrame(resizeFrame) }
  }, [])

  const easeOut = useCallback((value) => value * (2 - value), [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const context = canvas.getContext('2d')
    let frame
    const draw = (now) => {
      const scale = Math.min(window.devicePixelRatio || 1, 2)
      context.clearRect(0, 0, canvas.width / scale, canvas.height / scale)
      sparksRef.current = sparksRef.current.filter((spark) => {
        const progress = (now - spark.start) / duration
        if (progress >= 1) return false
        const eased = easeOut(progress)
        const distance = eased * sparkRadius
        const length = sparkSize * (1 - eased)
        const cos = Math.cos(spark.angle)
        const sin = Math.sin(spark.angle)
        context.globalAlpha = 1 - progress
        context.strokeStyle = sparkColor
        context.lineWidth = 1.7
        context.lineCap = 'round'
        context.beginPath()
        context.moveTo(spark.x + distance * cos, spark.y + distance * sin)
        context.lineTo(spark.x + (distance + length) * cos, spark.y + (distance + length) * sin)
        context.stroke()
        return true
      })
      context.globalAlpha = 1
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [duration, easeOut, sparkColor, sparkRadius, sparkSize])

  const handleClick = (event) => {
    const rect = canvasRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const start = performance.now()
    sparksRef.current.push(...Array.from({ length: sparkCount }, (_, index) => ({ x, y, start, angle: (Math.PI * 2 * index) / sparkCount })))
  }

  return <div className="click-spark" onClick={handleClick}><canvas ref={canvasRef} aria-hidden="true" />{children}</div>
}
