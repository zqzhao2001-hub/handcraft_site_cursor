import { motion } from 'framer-motion'
import { Scissors, Flower2, Bug, Snowflake } from 'lucide-react'

const crafts = [
  {
    icon: Bug,
    emoji: '🧸',
    title: '棉花娃娃',
    subtitle: 'Cotton Dolls',
    desc: '软软糯糯的棉花娃娃，每一只都有独特的个性和表情，是最温暖的陪伴。可以根据你的想法定制专属娃娃哦~',
    color: 'from-pink-50 to-rose-50',
    borderColor: 'border-pink-200',
    iconBg: 'bg-pink-100',
    iconColor: 'text-pink-500',
    tags: ['可定制', '纯手工', '可抱抱'],
  },
  {
    icon: Flower2,
    emoji: '🌺',
    title: '绒花缠花',
    subtitle: 'Velvet & Wire Flowers',
    desc: '传承千年的非遗手艺，用丝线和铜丝缠绕出永不凋零的花朵。每一片花瓣都凝聚着匠心。',
    color: 'from-purple-50 to-violet-50',
    borderColor: 'border-purple-200',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-500',
    tags: ['非遗技艺', '发饰', '永生花'],
  },
  {
    icon: Snowflake,
    emoji: '🧶',
    title: '钩针编织',
    subtitle: 'Crochet',
    desc: '一针一线钩出的小可爱们——从玩偶到家居饰品，每一件都是独一无二的手作温度。',
    color: 'from-sky-50 to-blue-50',
    borderColor: 'border-sky-200',
    iconBg: 'bg-sky-100',
    iconColor: 'text-sky-500',
    tags: ['钩织玩偶', '饰品', '家居'],
  },
  {
    icon: Scissors,
    emoji: '✂️',
    title: '剪纸艺术',
    subtitle: 'Paper Cutting',
    desc: '一把剪刀，一张红纸，剪出花鸟虫鱼、吉祥如意。传统剪纸与现代设计的碰撞~',
    color: 'from-amber-50 to-orange-50',
    borderColor: 'border-amber-200',
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
    tags: ['传统工艺', '装饰', '定制'],
  },
]

export default function CraftCategories() {
  return (
    <section id="crafts" className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block text-3xl mb-3 animate-wiggle">✿</span>
          <h2 className="font-handwrite text-4xl text-sky-800 mb-3">手作分类</h2>
          <p className="text-text-light text-sm font-display">Craft Categories ♡</p>
          <div className="lace-border mx-auto max-w-xs mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {crafts.map((craft, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className={`relative bg-gradient-to-br ${craft.color} rounded-3xl p-6 border-2 ${craft.borderColor} cursor-pointer group overflow-hidden`}
            >
              <div className="absolute top-0 left-0 right-0 h-full bg-white/0 group-hover:bg-white/30 transition-all duration-500" />

              <div className="washi-tape washi-tape-blue absolute -top-2 right-6 rotate-6 w-16 h-5 opacity-60" />

              <div className="relative flex gap-5">
                <div className={`shrink-0 w-16 h-16 ${craft.iconBg} rounded-2xl flex items-center justify-center group-hover:animate-wiggle`}>
                  <span className="text-3xl">{craft.emoji}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-bold text-lg text-sky-800 mb-1">{craft.title}</h3>
                  <p className="text-xs text-text-light font-display mb-3">{craft.subtitle}</p>
                  <p className="text-sm text-text-main/80 leading-relaxed mb-4">{craft.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {craft.tags.map((tag, j) => (
                      <span
                        key={j}
                        className="inline-block px-3 py-1 bg-white/70 rounded-full text-xs font-medium text-sky-700 border border-white/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
