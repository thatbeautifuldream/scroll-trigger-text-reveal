import { motion, MotionValue, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

type TParagraphProps = {
  paragraph: string
  startOffset?: number
  endOffset?: number
}

export function Paragraph({ paragraph, startOffset = 0.9, endOffset = 0.25 }: TParagraphProps) {
  const container = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: container,
    offset: [`start ${startOffset}`, `start ${endOffset}`],
  })

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <motion.p
      ref={container}
      className="flex text-6xl leading-none p-10 max-w-screen-xl text-white"
      style={{ opacity }}
    >
      {paragraph}
    </motion.p>
  )
}

type TParagraphLinesProps = {
  lines: string[]
  startOffset?: number
  endOffset?: number
}

export function ParagraphLines({ lines, startOffset = 0.9, endOffset = 0.25 }: TParagraphLinesProps) {
  const container = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: container,
    offset: [`start ${startOffset}`, `start ${endOffset}`],
  })

  return (
    <div
      ref={container}
      className="flex flex-col text-6xl leading-tight p-10 max-w-screen-xl text-white font-medium"
    >
      {lines.map((line, i) => {
        const start = i / lines.length
        const end = start + 1 / lines.length
        return (
          <Line key={i} progress={scrollYProgress} range={[start, end]}>
            {line}
          </Line>
        )
      })}
    </div>
  )
}

type TLineProps = {
  children: string
  progress: MotionValue<number>
  range: [number, number]
}

const Line = ({ children, progress, range }: TLineProps) => {
  const opacity = useTransform(progress, range, [0, 1])

  if (children === '') {
    return <span className="h-4" />
  }

  return (
    <span className="relative">
      <span className="absolute opacity-20">{children}</span>
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  )
}
