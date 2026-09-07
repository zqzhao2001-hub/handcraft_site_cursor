import { useEffect, useState } from 'react'

const decorations = [
  { emoji: '🌸', size: 'text-2xl', delay: 0 },
  { emoji: '✿', size: 'text-xl', delay: 1 },
  { emoji: '♡', size: 'text-lg', delay: 2 },
  { emoji: '✂', size: 'text-xl', delay: 0.5 },
  { emoji: '🧶', size: 'text-2xl', delay: 3 },
  { emoji: '☁', size: 'text-3xl', delay: 1.5 },
  { emoji: '⭐', size: 'text-sm', delay: 2.5 },
  { emoji: '🪡', size: 'text-xl', delay: 0.8 },
  { emoji: '🎀', size: 'text-lg', delay: 1.2 },
  { emoji: '🌷', size: 'text-xl', delay: 2.8 },
]

const positions = [
  { top: '5%', left: '3%' },
  { top: '12%', right: '5%' },
  { top: '25%', left: '2%' },
  { top: '35%', right: '3%' },
  { top: '48%', left: '4%' },
  { top: '55%', right: '2%' },
  { top: '65%', left: '1%' },
  { top: '75%', right: '4%' },
  { top: '85%', left: '3%' },
  { top: '92%', right: '3%' },
]

export default function FloatingDecorations() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {decorations.map((deco, i) => (
        <div
          key={i}
          className={`absolute ${deco.size} opacity-20 select-none`}
          style={{
            ...positions[i],
            transform: `translateY(${scrollY * (0.02 + i * 0.008)}px) rotate(${scrollY * 0.02}deg)`,
            animationDelay: `${deco.delay}s`,
            transition: 'transform 0.3s ease-out',
          }}
        >
          <span className="animate-float-slow inline-block" style={{ animationDelay: `${deco.delay}s` }}>
            {deco.emoji}
          </span>
        </div>
      ))}
    </div>
  )
}
