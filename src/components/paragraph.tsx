import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

type TParagraphProps = {
  paragraph: string
}

export function Paragraph({ paragraph }: TParagraphProps) {
  const container = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start 0.9', 'start 0.25'],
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
