import { motion, MotionValue, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

type TCharacterProps = {
  lines: string[]
  startOffset?: number
  endOffset?: number
}

export function Character({ lines, startOffset = 0.9, endOffset = 0.25 }: TCharacterProps) {
  const container = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: container,
    offset: [`start ${startOffset}`, `start ${endOffset}`],
  })

  const totalWords = lines.filter(line => line !== '').reduce((acc, line) => acc + line.split(' ').length, 0)
  let wordIndex = 0

  return (
    <div
      ref={container}
      className="flex flex-col text-6xl leading-tight p-10 max-w-screen-xl text-white font-medium"
    >
      {lines.map((line, lineIdx) => {
        if (line === '') {
          return <span key={lineIdx} className="h-4" />
        }

        const words = line.split(' ')
        const lineWords = words.map((word, i) => {
          const currentWordIndex = wordIndex++
          const start = currentWordIndex / totalWords
          const end = start + 1 / totalWords
          return (
            <Word key={`${lineIdx}-${i}`} progress={scrollYProgress} range={[start, end]}>
              {word}
            </Word>
          )
        })

        return (
          <div key={lineIdx} className="flex flex-wrap">
            {lineWords}
          </div>
        )
      })}
    </div>
  )
}

type TWordProps = {
  children: string
  progress: MotionValue<number>
  range: [number, number]
}

const Word = ({ children, progress, range }: TWordProps) => {
  const amount = range[1] - range[0]
  const step = amount / children.length

  return (
    <span className="relative mr-3 mt-3">
      {children.split('').map((char, i) => {
        const start = range[0] + i * step
        const end = range[0] + (i + 1) * step
        return (
          <Char key={`c_${i}`} progress={progress} range={[start, end]}>
            {char}
          </Char>
        )
      })}
    </span>
  )
}

type TCharProps = {
  children: string
  progress: MotionValue<number>
  range: [number, number]
}

const Char = ({ children, progress, range }: TCharProps) => {
  const opacity = useTransform(progress, range, [0, 1])

  return (
    <span className="relative">
      <span className="absolute opacity-20">{children}</span>
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  )
}
