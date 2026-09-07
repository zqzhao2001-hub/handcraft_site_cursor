import { motion } from 'framer-motion'

const materials = [
  {
    emoji: '🧵',
    name: '真丝绣线',
    origin: '苏州',
    desc: '光泽柔和，色彩丰富，用于缠花与刺绣',
    color: 'from-pink-50 to-rose-50',
    border: 'border-pink-200',
  },
  {
    emoji: '🪡',
    name: '铜丝骨架',
    origin: '手工打磨',
    desc: '柔韧度高，塑形能力强，是缠花的灵魂',
    color: 'from-amber-50 to-yellow-50',
    border: 'border-amber-200',
  },
  {
    emoji: '☁️',
    name: 'PP棉填充',
    origin: '优选A级',
    desc: '蓬松度好，回弹性佳，让娃娃抱起来软软的',
    color: 'from-sky-50 to-blue-50',
    border: 'border-sky-200',
  },
  {
    emoji: '🧶',
    name: '牛奶棉线',
    origin: '进口纤维',
    desc: '触感丝滑，不易起球，钩针作品更显精致',
    color: 'from-purple-50 to-violet-50',
    border: 'border-purple-200',
  },
  {
    emoji: '📜',
    name: '手工宣纸',
    origin: '安徽泾县',
    desc: '薄而韧，适合精细剪纸创作',
    color: 'from-orange-50 to-amber-50',
    border: 'border-orange-200',
  },
  {
    emoji: '🎀',
    name: '法式蕾丝',
    origin: '精选面料',
    desc: '用于娃娃衣服的装饰与配件',
    color: 'from-rose-50 to-pink-50',
    border: 'border-rose-200',
  },
]

export default function Materials() {
  return (
    <section id="materials" className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block text-3xl mb-3 animate-wiggle">🏛️</span>
          <h2 className="font-handwrite text-4xl text-sky-800 mb-3">材料博物馆</h2>
          <p className="text-text-light text-sm font-display">Material Library ♡ 好作品从好材料开始</p>
          <div className="lace-border-pink mx-auto max-w-xs mt-6" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {materials.map((mat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4, rotate: i % 2 === 0 ? 1 : -1 }}
              className={`relative bg-gradient-to-br ${mat.color} rounded-2xl p-5 border-2 ${mat.border} cursor-pointer group`}
            >
              <div className="masking-tape-corner washi-tape-blue absolute -top-1.5 right-3 rotate-[10deg] w-10 h-3 opacity-50" />

              <span className="text-3xl mb-3 block group-hover:animate-wiggle">{mat.emoji}</span>
              <h4 className="font-display font-bold text-sky-800 mb-1">{mat.name}</h4>
              <p className="text-[11px] text-text-light mb-2 font-display">✿ {mat.origin}</p>
              <p className="text-xs text-text-main/70 leading-relaxed">{mat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
