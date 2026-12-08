import { useEffect } from 'react'
import { motion, stagger, useAnimate } from 'framer-motion'
import { cn } from '@/lib/utils'

export function TextGenerateEffect({
  words,
  className,
  wordClassName,
  highlightWords = [],
  highlightClassName = 'text-[var(--color-gold)]',
  filter = true,
  duration = 0.45,
}) {
  const [scope, animate] = useAnimate()
  const wordsArray = words.split(' ')
  const highlights = new Set(
    highlightWords.map((word) => word.toLowerCase()),
  )

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      animate(
        'span',
        { opacity: 1, filter: 'blur(0px)' },
        { duration: 0 },
      )
      return
    }

    animate(
      'span',
      {
        opacity: 1,
        filter: filter ? 'blur(0px)' : 'none',
      },
      {
        duration,
        delay: stagger(0.12),
      },
    )
  }, [animate, duration, filter, words])

  return (
    <div className={cn('leading-snug tracking-wide', className)}>
      <motion.div ref={scope} className="inline">
        {wordsArray.map((word, index) => {
          const highlighted = highlights.has(word.toLowerCase())
          return (
            <motion.span
              key={`${word}-${index}`}
              className={cn(
                'inline opacity-0 text-[var(--color-cream)]',
                wordClassName,
                highlighted && highlightClassName,
              )}
              style={{
                filter: filter ? 'blur(10px)' : 'none',
              }}
            >
              {word}{' '}
            </motion.span>
          )
        })}
      </motion.div>
    </div>
  )
}
