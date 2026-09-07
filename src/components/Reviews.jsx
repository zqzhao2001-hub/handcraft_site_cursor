import { motion } from 'framer-motion'
import { Star, Heart, Quote } from 'lucide-react'

const reviews = [
  {
    name: '小樱',
    avatar: '🌸',
    rating: 5,
    craft: '棉花娃娃',
    text: '收到娃娃的时候真的好感动！比图片还要可爱一百倍，手感超级好，每天抱着睡觉！手作娘真的好用心~',
    date: '2024-03',
  },
  {
    name: '月兔',
    avatar: '🐰',
    rating: 5,
    craft: '绒花缠花',
    text: '发簪精致到不行！每一片花瓣的渐变色都好美，戴出去被好多人问在哪里买的，超有面子~',
    date: '2024-02',
  },
  {
    name: '云朵',
    avatar: '☁️',
    rating: 5,
    craft: '钩针',
    text: '定制了一个钩针小熊送给闺蜜当生日礼物，她收到直接哭了说太可爱了！包装也很精致~',
    date: '2024-03',
  },
  {
    name: '橘子',
    avatar: '🍊',
    rating: 5,
    craft: '剪纸',
    text: '过年定了一套窗花，贴在窗户上美翻了！特别有年味，家里来客人都夸好看，明年还要定！',
    date: '2024-01',
  },
  {
    name: '星星',
    avatar: '⭐',
    rating: 5,
    craft: '棉花娃娃',
    text: '第二次回购了！这次定制了一只小猫咪，和我家真猫一模一样！进度追踪功能也很贴心~',
    date: '2024-03',
  },
  {
    name: '蜜桃',
    avatar: '🍑',
    rating: 5,
    craft: '组合套装',
    text: '定了梦幻定制套装，娃娃+缠花发卡+剪纸背景，整套放在一起简直就是艺术品！值得等待！',
    date: '2024-02',
  },
]

export default function Reviews() {
  return (
    <section className="relative py-20 px-4 bg-gradient-to-b from-transparent via-cream-yellow/10 to-transparent">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block text-3xl mb-3 animate-sparkle">💌</span>
          <h2 className="font-handwrite text-4xl text-sky-800 mb-3">温暖留言</h2>
          <p className="text-text-light text-sm font-display">Kudos ♡ 来自小伙伴们的心意</p>
          <div className="lace-border mx-auto max-w-xs mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -3 }}
              className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-5 border-2 border-border-soft/20 kawaii-shadow group"
            >
              <div className="washi-tape washi-tape-pink absolute -top-2 left-6 -rotate-3 w-14 h-4 opacity-50" />

              <Quote size={20} className="text-sky-200 mb-3" />

              <p className="text-sm text-text-main/80 leading-relaxed mb-4 min-h-[60px]">
                {review.text}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{review.avatar}</span>
                  <div>
                    <p className="font-display font-bold text-sm text-sky-800">{review.name}</p>
                    <p className="text-[10px] text-text-light">{review.craft} · {review.date}</p>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <Star key={j} size={12} className="text-warm-yellow fill-warm-yellow" />
                  ))}
                </div>
              </div>

              <Heart
                size={14}
                className="absolute bottom-4 right-4 text-soft-pink/30 group-hover:text-soft-pink/60 transition-colors"
                fill="currentColor"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
