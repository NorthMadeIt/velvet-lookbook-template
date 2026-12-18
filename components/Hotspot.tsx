'use client'

interface HotspotProps {
  x: number
  y: number
  onClick: () => void
}

export default function Hotspot({ x, y, onClick }: HotspotProps) {
  return (
    <button
      onClick={onClick}
      className="absolute w-6 h-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white border-2 border-black shadow-md hover:scale-110 transition"
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      <span className="block w-2 h-2 bg-black rounded-full mx-auto"></span>
    </button>
  )
}
