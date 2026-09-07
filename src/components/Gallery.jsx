import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Heart, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react'

const galleryItems = [
  { id: 1, category: '棉花娃娃', title: '樱花兔兔', emoji: '🐰', h: 'h-64', bg: 'from-pink-100 to-pink-50', desc: '穿着樱花和服的兔兔娃娃' },
  { id: 2, category: '绒花缠花', title: '牡丹发簪', emoji: '🌸', h: 'h-80', bg: 'from-rose-100 to-purple-50', desc: '传统牡丹缠花发簪' },
  { id: 3, category: '钩针', title: '彩虹小熊', emoji: '🧸', h: 'h-56', bg: 'from-sky-100 to-blue-50', desc: '彩虹配色的钩针小熊' },
  { id: 4, category: '剪纸', title: '春字窗花', emoji: '🏮', h: 'h-72', bg: 'from-red-50 to-amber-50', desc: '精致的春节剪纸' },
  { id: 5, category: '棉花娃娃', title: '星星猫咪', emoji: '🐱', h: 'h-80', bg: 'from-indigo-50 to-sky-50', desc: '戴星星帽子的猫咪娃娃' },
  { id: 6, category: '钩针', title: '花朵杯垫', emoji: '🌼', h: 'h-56', bg: 'from-yellow-50 to-amber-50', desc: '向日葵花朵杯垫套装' },
  { id: 7, category: '绒花缠花', title: '蝴蝶胸针', emoji: '🦋', h: 'h-64', bg: 'from-violet-50 to-pink-50', desc: '精致蝴蝶丝线缠花' },
  { id: 8, category: '棉花娃娃', title: '小狐狸', emoji: '🦊', h: 'h-72', bg: 'from-orange-50 to-amber-50', desc: '穿斗篷的小狐狸娃娃' },
  { id: 9, category: '剪纸', title: '双鱼窗花', emoji: '🐟', h: 'h-60', bg: 'from-sky-50 to-teal-50', desc: '年年有鱼吉祥剪纸' },
  { id: 10, category: '钩针', title: '草莓包包', emoji: '🍓', h: 'h-68', bg: 'from-red-50 to-pink-50', desc: '可爱草莓造型手提包' },
  { id: 11, category: '绒花缠花', title: '梅花步摇', emoji: '💮', h: 'h-76', bg: 'from-pink-50 to-rose-50', desc: '带流苏的梅花步摇' },
  { id: 12, category: '棉花娃娃', title: '企鹅宝宝', emoji: '🐧', h: 'h-60', bg: 'from-sky-100 to-gray-50', desc: '围围巾的企鹅棉花娃娃' },
]

const categories = ['全部', '棉花娃娃', '绒花缠花', '钩针', '剪纸']

export default function Gallery() {
  const [filter, setFilter] = useState('全部')
  const [selected, setSelected] = useState(null)

  const filtered = filter === '全部' ? galleryItems : galleryItems.filter(item => item.category === filter)

  const handlePrev = () => {
    const idx = filtered.findIndex(item => item.id === selected.id)
    setSelected(filtered[(idx - 1 + filtered.length) % filtered.length])
  }

  const handleNext = () => {
    const idx = filtered.findIndex(item => item.id === selected.id)
    setSelected(filtered[(idx + 1) % filtered.length])
  }

  return (
    <section id="gallery" className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="inline-block text-3xl mb-3 animate-float">🎨</span>
          <h2 className="font-handwrite text-4xl text-sky-800 mb-3">作品集</h2>
          <p className="text-text-light text-sm font-display">Gallery ♡ 每一件都是用心之作</p>
          <div className="lace-border-pink mx-auto max-w-xs mt-6" />
        </motion.div>

        <div className="flex justify-center flex-wrap gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`btn-squish px-5 py-2 rounded-full text-sm font-medium transition-all border-2 ${
                filter === cat
                  ? 'bg-sky-200 text-sky-800 border-sky-300 shadow-sm'
                  : 'bg-white/70 text-text-main border-transparent hover:border-sky-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelected(item)}
                className={`break-inside-avoid relative bg-gradient-to-br ${item.bg} ${item.h} rounded-2xl overflow-hidden cursor-pointer group border-2 border-white/60 hover:border-sky-200 transition-all`}
              >
                <div className="masking-tape-corner washi-tape-pink absolute -top-1.5 -left-0.5 rotate-[-15deg] w-12 h-3 opacity-70" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl group-hover:scale-110 transition-transform duration-300">{item.emoji}</span>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white text-sm font-bold font-display">{item.title}</p>
                  <p className="text-white/80 text-xs">{item.desc}</p>
                </div>

                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-white/80 backdrop-blur-sm rounded-full p-2">
                    <ZoomIn size={14} className="text-sky-700" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              onClick={e => e.stopPropagation()}
              className="relative bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl"
            >
              <div className={`relative bg-gradient-to-br ${selected.bg} h-80 flex items-center justify-center`}>
                <span className="text-8xl">{selected.emoji}</span>
                <button
                  onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/70 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); handleNext(); }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/70 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display font-bold text-xl text-sky-800">{selected.title}</h3>
                  <span className="text-xs px-3 py-1 bg-sky-100 text-sky-700 rounded-full font-medium">{selected.category}</span>
                </div>
                <p className="text-text-main/70 text-sm mb-4">{selected.desc}</p>
                <div className="flex items-center gap-3">
                  <button className="btn-squish flex items-center gap-1 px-4 py-2 bg-soft-pink/20 text-soft-pink rounded-full text-sm font-medium border border-soft-pink/30">
                    <Heart size={14} fill="currentColor" />
                    喜欢
                  </button>
                  <a href="#pricing" onClick={() => setSelected(null)} className="btn-squish px-4 py-2 bg-sky-100 text-sky-700 rounded-full text-sm font-medium">
                    我也想要一个 →
                  </a>
                </div>
              </div>

              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-colors"
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
