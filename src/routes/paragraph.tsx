import { createFileRoute } from '@tanstack/react-router'
import { ParagraphLines } from '../components/paragraph'
import { useControls } from 'leva'
import { DEMO_PARAGRAPH_LINES } from '../constants'

export const Route = createFileRoute('/paragraph')({
  component: ParagraphDemo,
})

function ParagraphDemo() {
  const { startOffset, endOffset } = useControls({
    startOffset: {
      value: 0.60,
      min: 0,
      max: 1,
      step: 0.05,
      label: 'Start Offset',
    },
    endOffset: {
      value: 0.25,
      min: 0,
      max: 1,
      step: 0.05,
      label: 'End Offset',
    },
  })

  return (
    <div className="min-h-screen bg-black">
      <div className="h-screen flex items-center justify-center">
        <h1 className="text-white text-4xl">Paragraph Animation Demo</h1>
      </div>
      <div className="flex items-center justify-center">
        <ParagraphLines lines={DEMO_PARAGRAPH_LINES} startOffset={startOffset} endOffset={endOffset} />
      </div>
      <div className="h-screen" />
    </div>
  )
}
