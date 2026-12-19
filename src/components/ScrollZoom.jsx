import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'

/**
 * ScrollZoom
 * Continuously scales an element as the user scrolls past it, creating smooth
 * Z-axis depth with damped spring inertia (GPU-accelerated transform only).
 */
export default function ScrollZoom({
  children,
  className = '',
  fromScale = 0.9,
  toScale = 1,
  exitScale = 0.96,
  fromY = 28,
  toY = 0,
  fromOpacity = 0.72,
  offset = ['start end', 'center center', 'end start'],
  enableExit = false,
}) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: enableExit ? offset : ['start 92%', 'center 58%'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.4,
  })

  const scale = useTransform(
    smoothProgress,
    enableExit ? [0, 0.5, 1] : [0, 1],
    enableExit ? [fromScale, toScale, exitScale] : [fromScale, toScale],
  )

  const y = useTransform(
    smoothProgress,
    enableExit ? [0, 0.5, 1] : [0, 1],
    enableExit ? [fromY, toY, -fromY * 0.45] : [fromY, toY],
  )

  const opacity = useTransform(
    smoothProgress,
    enableExit ? [0, 0.25, 0.85, 1] : [0, 0.65, 1],
    enableExit ? [fromOpacity, 1, 1, 0.75] : [fromOpacity, 0.96, 1],
  )

  return (
    <motion.div
      ref={ref}
      style={{ scale, y, opacity, willChange: 'transform, opacity' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
