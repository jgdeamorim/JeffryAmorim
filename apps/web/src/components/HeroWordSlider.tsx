import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { useEffect, useState } from 'react'

const SEQUENCE = [
  { word: 'Intelligence', finale: 'Futures', holdMs: 2000 },
  { word: 'Adaptive', finale: 'Futures', holdMs: 2000 },
  { word: 'Evolution', finale: 'Futures', holdMs: 2000 },
  { word: 'Digital', finale: 'Futures', holdMs: 2000 },
  { word: 'Digital', finale: 'Now.', holdMs: 5000 },
] as const

export function HeroWordSlider() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIndex((prev) => (prev + 1) % SEQUENCE.length)
    }, SEQUENCE[index].holdMs)
    return () => window.clearTimeout(timer)
  }, [index])

  const current = SEQUENCE[index]

  return (
    <h1
      className="flex flex-col items-start lg:items-end text-left lg:text-right text-[clamp(36px,10.5vw,56px)] sm:text-[clamp(44px,7vw,72px)] lg:text-[clamp(48px,5.5vw,86px)] font-bold leading-[0.96] tracking-[-0.045em] text-white"
      aria-label="Build Digital Futures — inteligência, adaptação, evolução e agora."
    >
      <span className="block whitespace-nowrap" aria-hidden="true">Build</span>

      <span className="block min-h-[1em] whitespace-nowrap" aria-hidden="true">
        <AnimatePresence mode="wait">
          <m.span
            key={current.word}
            initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
            transition={{ duration: 0.34, ease: 'easeOut' }}
            className="inline-block text-stroke-accent"
          >
            {current.word}
          </m.span>
        </AnimatePresence>
      </span>

      <span className="block min-h-[1em] whitespace-nowrap" aria-hidden="true">
        <AnimatePresence mode="wait">
          <m.span
            key={current.finale}
            initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
            transition={{ duration: 0.34, ease: 'easeOut' }}
            className="inline-block"
          >
            {current.finale}
          </m.span>
        </AnimatePresence>
      </span>
    </h1>
  )
}
