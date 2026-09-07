import { Sparkles, ArrowDown, Heart } from 'lucide-react'
import { motion } from 'framer-motion'

const heroImages = [
  { emoji: '🧸', label: '棉花娃娃', bg: 'from-pink-100 to-sky-100' },
  { emoji: '🌺', label: '绒花缠花', bg: 'from-rose-100 to-purple-100' },
  { emoji: '🧶', label: '钩针作品', bg: 'from-sky-100 to-blue-100' },
  { emoji: '✂️', label: '剪纸艺术', bg: 'from-amber-50 to-orange-100' },
]

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      <div className="absolute inset-0 bg-dot-pattern opacity-40" />

      <div className="absolute top-32 right-12 w-24 h-24 bg-cream-yellow/30 rounded-full blur-2xl" />
      <div className="absolute bottom-32 left-12 w-32 h-32 bg-soft-pink/20 rounded-full blur-3xl" />
      <div className="absolute top-48 left-1/4 w-16 h-16 bg-lavender/20 rounded-full blur-xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-cream-yellow/60 rounded-full text-sm text-amber-700 mb-6 border border-warm-yellow/30">
            <Sparkles size={14} />
            <span>每一件都是独一无二的心意 ♡</span>
          </div>

          <h2 className="font-handwrite text-5xl md:text-6xl text-sky-800 leading-tight mb-4">
            手作的温度
          </h2>
          <h3 className="font-display text-2xl md:text-3xl text-sky-600 mb-6 font-semibold">
            用针线编织小小世界
          </h3>
          <p className="text-text-main/80 text-base leading-relaxed mb-8 max-w-md">
            你好呀，我是一名手作娘 ♪ 专注于棉花娃娃、绒花缠花、钩针编织与传统剪纸。
            每一件作品都承载着满满的心意，希望能为你的生活增添一份温暖与美好。
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#pricing"
              className="btn-squish inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-sky-300 to-sky-400 text-white rounded-full font-bold shadow-lg shadow-sky-200/50"
            >
              <Heart size={16} fill="white" />
              预约定制
            </a>
            <a
              href="#gallery"
              className="btn-squish inline-flex items-center gap-2 px-8 py-3.5 bg-white/80 text-sky-700 rounded-full font-bold border-2 border-sky-200 hover:border-sky-300"
            >
              浏览作品集
              <ArrowDown size={16} />
            </a>
          </div>

          <div className="flex items-center gap-6 mt-10">
            <div className="text-center">
              <p className="font-display font-bold text-2xl text-sky-700">200+</p>
              <p className="text-xs text-text-light">完成作品</p>
            </div>
            <div className="w-px h-8 bg-border-soft/50" />
            <div className="text-center">
              <p className="font-display font-bold text-2xl text-sky-700">4</p>
              <p className="text-xs text-text-light">手作门类</p>
            </div>
            <div className="w-px h-8 bg-border-soft/50" />
            <div className="text-center">
              <p className="font-display font-bold text-2xl text-sky-700">98%</p>
              <p className="text-xs text-text-light">好评率</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative bg-white/60 backdrop-blur-sm rounded-3xl p-6 border-2 border-border-soft/30 kawaii-shadow">
            <div className="washi-tape washi-tape-pink absolute -top-3 left-8 -rotate-6" />
            <div className="washi-tape washi-tape-blue absolute -top-3 right-12 rotate-3" />

            <div className="grid grid-cols-2 gap-4">
              {heroImages.map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 2 : -2 }}
                  className={`relative bg-gradient-to-br ${item.bg} rounded-2xl p-6 flex flex-col items-center justify-center aspect-square cursor-pointer group`}
                >
                  <div className="masking-tape-corner washi-tape-yellow absolute -top-2 -left-1 rotate-[-20deg] w-10 h-3.5" />
                  <span className="text-5xl mb-3 group-hover:animate-wiggle inline-block transition-transform">
                    {item.emoji}
                  </span>
                  <span className="text-sm font-bold text-sky-800/80 font-display">{item.label}</span>
                  <Heart
                    size={12}
                    className="absolute top-3 right-3 text-soft-pink opacity-0 group-hover:opacity-100 transition-opacity"
                    fill="currentColor"
                  />
                </motion.div>
              ))}
            </div>

            <div className="washi-tape washi-tape-yellow absolute -bottom-3 left-1/2 -translate-x-1/2 rotate-1" />
          </div>

          <div className="absolute -bottom-6 -right-4 text-4xl animate-float select-none">🌸</div>
          <div className="absolute -top-4 -left-6 text-3xl animate-float-slow select-none">☁️</div>
        </motion.div>
      </div>
    </section>
  )
}
