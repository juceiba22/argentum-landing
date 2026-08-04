import React, { useRef, useCallback, useEffect } from 'react'

interface MagnetProps {
  children: React.ReactNode
  padding?: number
  strength?: number
  activeTransition?: string
  inactiveTransition?: string
  className?: string
}

const Magnet: React.FC<MagnetProps> = ({
  children,
  padding = 150,
  strength = 3,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
  className = '',
}) => {
  const elementRef = useRef<HTMLDivElement>(null)
  const isActive = useRef(false)

  /** Shared logic — given client x/y, apply or reset the magnetic transform */
  const applyMagnet = useCallback(
    (clientX: number, clientY: number) => {
      const el = elementRef.current
      if (!el) return

      // getBoundingClientRect() already accounts for ALL CSS transforms on the element
      const rect = el.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      const distX = clientX - centerX
      const distY = clientY - centerY

      const inZoneX = Math.abs(distX) < rect.width / 2 + padding
      const inZoneY = Math.abs(distY) < rect.height / 2 + padding

      if (inZoneX && inZoneY) {
        if (!isActive.current) {
          isActive.current = true
          el.style.transition = activeTransition
        }
        el.style.willChange = 'transform'
        el.style.transform = `translate3d(${distX / strength}px, ${distY / strength}px, 0)`
      } else if (isActive.current) {
        resetMagnet()
      }
    },
    [padding, strength, activeTransition, inactiveTransition]
  )

  const resetMagnet = useCallback(() => {
    const el = elementRef.current
    if (!el) return
    isActive.current = false
    el.style.transition = inactiveTransition
    el.style.transform = 'translate3d(0, 0, 0)'
    setTimeout(() => {
      if (el) el.style.willChange = 'auto'
    }, 600)
  }, [inactiveTransition])

  // ── Mouse events ───────────────────────────────────────────
  const handleMouseMove = useCallback(
    (e: MouseEvent) => applyMagnet(e.clientX, e.clientY),
    [applyMagnet]
  )

  const handleMouseLeave = useCallback(() => resetMagnet(), [resetMagnet])

  // ── Touch events ───────────────────────────────────────────
  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      const touch = e.touches[0]
      if (touch) applyMagnet(touch.clientX, touch.clientY)
    },
    [applyMagnet]
  )

  const handleTouchEnd = useCallback(() => resetMagnet(), [resetMagnet])

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('touchmove', handleTouchMove, { passive: true })
    window.addEventListener('touchend', handleTouchEnd)
    window.addEventListener('touchcancel', handleTouchEnd)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', handleTouchEnd)
      window.removeEventListener('touchcancel', handleTouchEnd)
    }
  }, [handleMouseMove, handleMouseLeave, handleTouchMove, handleTouchEnd])

  return (
    <div ref={elementRef} className={className}>
      {children}
    </div>
  )
}

export default Magnet
