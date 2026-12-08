import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useTransform,
} from 'framer-motion'
import { cn } from '@/lib/utils'

function MovingBorderTrail({
  children,
  duration = 3000,
  rx,
  ry,
  ...otherProps
}) {
  const pathRef = useRef(null)
  const progress = useMotionValue(0)

  useAnimationFrame((time) => {
    const length = pathRef.current?.getTotalLength()
    if (!length) return
    const pxPerMillisecond = length / duration
    progress.set((time * pxPerMillisecond) % length)
  })

  const x = useTransform(progress, (val) => pathRef.current?.getPointAtLength(val).x ?? 0)
  const y = useTransform(progress, (val) => pathRef.current?.getPointAtLength(val).y ?? 0)
  const transform = useMotionTemplate`translateX(${x}px) translateY(${y}px) translateX(-50%) translateY(-50%)`

  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="absolute h-full w-full"
        width="100%"
        height="100%"
        {...otherProps}
      >
        <rect fill="none" width="100%" height="100%" rx={rx} ry={ry} ref={pathRef} />
      </svg>
      <motion.div style={{ position: 'absolute', top: 0, left: 0, display: 'inline-block', transform }}>
        {children}
      </motion.div>
    </>
  )
}

export function MovingBorder({
  children,
  as: Component = 'button',
  duration = 2800,
  borderRadius = '9999px',
  containerClassName,
  borderClassName,
  className,
  ...props
}) {
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduceMotion(media.matches)
    const onChange = () => setReduceMotion(media.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return (
    <Component
      className={cn(
        'relative h-10 w-auto overflow-hidden bg-transparent p-[1px] text-sm',
        containerClassName,
      )}
      style={{ borderRadius }}
      {...props}
    >
      <div
        className="absolute inset-0"
        style={{ borderRadius: `calc(${borderRadius} * 0.96)` }}
      >
        {!reduceMotion ? (
          <MovingBorderTrail duration={duration} rx="30%" ry="30%">
            <div
              className={cn(
                'h-16 w-16 opacity-[0.85] [background:radial-gradient(#d4af63_35%,transparent_65%)]',
                borderClassName,
              )}
            />
          </MovingBorderTrail>
        ) : (
          <div className="absolute inset-0 rounded-[inherit] bg-[var(--color-gold)]/35" />
        )}
      </div>

      <div
        className={cn(
          'relative flex h-full w-full items-center justify-center border border-[var(--color-gold)]/20 bg-[var(--color-night)] text-[var(--color-cream)] antialiased backdrop-blur-xl',
          className,
        )}
        style={{ borderRadius: `calc(${borderRadius} * 0.96)` }}
      >
        {children}
      </div>
    </Component>
  )
}
