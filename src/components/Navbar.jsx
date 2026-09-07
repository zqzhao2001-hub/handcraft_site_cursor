import { useState } from 'react'
import { Menu, X, Heart, Sparkles } from 'lucide-react'

const navLinks = [
  { label: '首页', href: '#home' },
  { label: '手作分类', href: '#crafts' },
  { label: '作品集', href: '#gallery' },
  { label: '预约定制', href: '#pricing' },
  { label: '进度查询', href: '#tracker' },
  { label: '材料博物馆', href: '#materials' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b-2 border-border-soft/30">
      <div className="lace-border" />
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 group">
          <span className="text-2xl group-hover:animate-wiggle inline-block">🧸</span>
          <div>
            <h1 className="font-display font-bold text-lg text-sky-700 leading-tight">
              Amongtrees
            </h1>
            <p className="text-[10px] text-text-light font-display tracking-wider">& Crafts ✿</p>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-2 text-sm rounded-xl text-text-main hover:bg-cream-yellow/50 hover:text-sky-700 transition-all duration-300 font-medium btn-squish"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#pricing"
            className="ml-2 px-5 py-2 bg-gradient-to-r from-sky-200 to-sky-300 text-sky-800 rounded-full text-sm font-bold btn-squish flex items-center gap-1 shadow-sm"
          >
            <Heart size={14} fill="currentColor" />
            立即预约
          </a>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-xl hover:bg-sky-100 transition-colors"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-border-soft/30 px-4 pb-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block py-3 px-4 text-sm rounded-xl text-text-main hover:bg-cream-yellow/30 transition-colors border-b border-border-soft/10"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#pricing"
            onClick={() => setIsOpen(false)}
            className="block mt-3 text-center px-5 py-3 bg-gradient-to-r from-sky-200 to-sky-300 text-sky-800 rounded-full text-sm font-bold"
          >
            <Sparkles size={14} className="inline mr-1" />
            立即预约
          </a>
        </div>
      )}
    </nav>
  )
}
