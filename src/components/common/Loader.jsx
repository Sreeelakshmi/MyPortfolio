import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Loader.css'

const NODES = [
  { cx: 30, cy: 30 }, { cx: 90, cy: 20 }, { cx: 60, cy: 60 },
  { cx: 20, cy: 85 }, { cx: 100, cy: 90 },
]
const EDGES = [[0, 2], [1, 2], [2, 3], [2, 4]]

export default function Loader() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    document.body.classList.add('no-scroll')
    const timer = setTimeout(() => {
      setVisible(false)
      document.body.classList.remove('no-scroll')
    }, 1400)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <svg viewBox="0 0 120 110" className="loader-graph" aria-hidden="true">
            {EDGES.map(([a, b], i) => (
              <motion.line
                key={i}
                x1={NODES[a].cx} y1={NODES[a].cy}
                x2={NODES[b].cx} y2={NODES[b].cy}
                stroke="var(--primary-light)"
                strokeWidth="1"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.6 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeInOut' }}
              />
            ))}
            {NODES.map((n, i) => (
              <motion.circle
                key={i}
                cx={n.cx} cy={n.cy} r="5"
                fill="var(--primary)"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0, 1.3, 1], opacity: 1 }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              />
            ))}
          </svg>
          <motion.p
            className="loader-label"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            initializing<span className="loader-dots">...</span>
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
