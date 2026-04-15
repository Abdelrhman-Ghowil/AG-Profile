import { useEffect, useMemo, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

type TiltCardProps = React.ComponentProps<'button'> & {
  intensity?: number
  scale?: number
}

export default function TiltCard({ intensity = 10, scale = 1.02, className, style, ...props }: TiltCardProps) {
  const ref = useRef<HTMLButtonElement | null>(null)
  const frame = useRef<number | null>(null)
  const [t, setT] = useState({ rx: 0, ry: 0 })

  const prefersReducedMotion = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, [])

  useEffect(() => {
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current)
    }
  }, [])

  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion) return
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    const ry = (px - 0.5) * intensity
    const rx = (0.5 - py) * intensity

    if (frame.current) cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => setT({ rx, ry }))
  }

  const onLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    props.onPointerLeave?.(e)
    if (prefersReducedMotion) return
    if (frame.current) cancelAnimationFrame(frame.current)
    setT({ rx: 0, ry: 0 })
  }

  return (
    <button
      ref={ref}
      onPointerMove={(e) => {
        props.onPointerMove?.(e)
        onMove(e)
      }}
      onPointerLeave={onLeave}
      className={cn('will-change-transform [transform-style:preserve-3d] transition-transform duration-200', className)}
      style={{
        ...style,
        transform: `perspective(900px) rotateX(${t.rx}deg) rotateY(${t.ry}deg) scale(${t.rx === 0 && t.ry === 0 ? 1 : scale})`,
      }}
      {...props}
    />
  )
}

