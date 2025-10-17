import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="flex flex-col gap-6 text-center">
        <h1 className="text-white text-5xl mb-8">
          Scroll Text Animation Demos
        </h1>
        <Link
          to="/character"
          className="text-white text-3xl hover:opacity-70 hover:underline transition-opacity"
        >
          Character Animation
        </Link>
        <Link
          to="/word"
          className="text-white text-3xl hover:opacity-70 hover:underline transition-opacity"
        >
          Word Animation
        </Link>
        <Link
          to="/paragraph"
          className="text-white text-3xl hover:opacity-70 hover:underline transition-opacity"
        >
          Paragraph Animation
        </Link>
      </div>
    </div>
  )
}
