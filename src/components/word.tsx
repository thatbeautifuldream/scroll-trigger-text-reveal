import { motion, MotionValue, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

type TWordComponentProps = {
  paragraph: string
}

export default function WordComponent({ paragraph }: TWordComponentProps) {
  const container = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start 0.9', 'start 0.25'],
  })

  const words = paragraph.split(' ')

  return (
    <p
      ref={container}
      className="flex flex-wrap text-6xl leading-none p-10 max-w-screen-xl text-white"
    >
      {words.map((word, i) => {
        const start = i / words.length
        const end = start + 1 / words.length
        return (
          <Word key={i} progress={scrollYProgress} range={[start, end]}>
            {word}
          </Word>
        )
      })}
    </p>
  )
}

type TWordProps = {
  children: string
  progress: MotionValue<number>
  range: [number, number]
}

const Word = ({ children, progress, range }: TWordProps) => {
  const opacity = useTransform(progress, range, [0, 1])

  return (
    <span className="relative mr-3 mt-3">
      <span className="absolute opacity-20">{children}</span>
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  )
}
