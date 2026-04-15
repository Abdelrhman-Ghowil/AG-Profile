import { useEffect, useMemo, useRef, useState } from 'react'
import { type VariantProps } from 'class-variance-authority'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type MagneticButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
  strength?: number
}

export default function MagneticButton({
  strength = 16,
  className,
  variant = 'default',
  size = 'default',
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null)
  const frame = useRef<number | null>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined') return true
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])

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
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2)
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2)

    const x = Math.max(-1, Math.min(1, dx)) * strength
    const y = Math.max(-1, Math.min(1, dy)) * strength

    if (frame.current) cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => setOffset({ x, y }))
  }

  const onLeave = () => {
    if (prefersReducedMotion) return
    if (frame.current) cancelAnimationFrame(frame.current)
    setOffset({ x: 0, y: 0 })
  }

  return (
    <button
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }), 'will-change-transform transition-transform duration-200')}
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      {...props}
    />
  )
}
