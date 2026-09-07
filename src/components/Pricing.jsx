import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Sparkles, Crown, X, Upload, Send, Heart, AlertCircle } from 'lucide-react'

const plans = [
  {
    name: '基础款',
    subtitle: 'Basic',
    icon: Star,
    emoji: '⭐',
    price: '¥99',
    priceNote: '起',
    desc: '现货或简单定制，适合初次尝试手作魅力的你',
    color: 'from-sky-50 to-sky-100/50',
    borderColor: 'border-sky-200',
    btnColor: 'from-sky-200 to-sky-300',
    btnText: 'text-sky-800',
    features: [
      '现有款式选购',
      '基础配色定制',
      '7天制作周期',
      '精美包装',
    ],
    popular: false,
  },
  {
    name: '进阶款',
    subtitle: 'Standard',
    icon: Sparkles,
    emoji: '✨',
    price: '¥199',
    priceNote: '起',
    desc: '包含复杂工艺，如缠花配件和精细刺绣',
    color: 'from-cream-yellow/30 to-warm-yellow/20',
    borderColor: 'border-warm-yellow/60',
    btnColor: 'from-amber-200 to-amber-300',
    btnText: 'text-amber-800',
    features: [
      '包含基础款全部内容',
      '复杂工艺（缠花配件）',
      '个性化配色方案',
      '14天制作周期',
      '拍照记录制作过程',
    ],
    popular: true,
    slots: 5,
  },
  {
    name: '梦幻定制',
    subtitle: 'Premium',
    icon: Crown,
    emoji: '👑',
    price: '¥399',
    priceNote: '起',
    desc: '全手工棉花娃娃 + 剪纸主题背景，打造专属套装',
    color: 'from-lavender/30 to-purple-100/30',
    borderColor: 'border-purple-200',
    btnColor: 'from-purple-200 to-purple-300',
    btnText: 'text-purple-800',
    features: [
      '包含进阶款全部内容',
      '专属设计方案',
      '全手工棉花娃娃',
      '配套剪纸主题背景',
      '21天精心制作',
      '制作过程视频记录',
      '永久售后维护',
    ],
    popular: false,
  },
]

export default function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [formData, setFormData] = useState({
    name: '', contact: '', wechat: '', craftType: '棉花娃娃', requirements: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setSelectedPlan(null)
      setFormData({ name: '', contact: '', wechat: '', craftType: '棉花娃娃', requirements: '' })
    }, 3000)
  }

  return (
    <section id="pricing" className="relative py-20 px-4">
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block text-3xl mb-3 animate-sparkle">💎</span>
          <h2 className="font-handwrite text-4xl text-sky-800 mb-3">预约定制</h2>
          <p className="text-text-light text-sm font-display">Booking ♡ 选择适合你的方案</p>
          <div className="lace-border mx-auto max-w-xs mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className={`relative bg-gradient-to-b ${plan.color} rounded-3xl p-6 border-2 ${plan.borderColor} ${plan.popular ? 'kawaii-shadow-hover' : 'kawaii-shadow'}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-amber-300 to-amber-400 rounded-full text-xs font-bold text-amber-900 shadow-sm flex items-center gap-1">
                  <Heart size={10} fill="currentColor" /> 最受欢迎
                </div>
              )}

              <div className="washi-tape washi-tape-pink absolute -top-2 right-4 rotate-3 w-14 h-4 opacity-60" />

              <div className="text-center mb-6 pt-2">
                <span className="text-4xl mb-3 block">{plan.emoji}</span>
                <h3 className="font-display font-bold text-xl text-sky-800">{plan.name}</h3>
                <p className="text-xs text-text-light font-display">{plan.subtitle}</p>
              </div>

              <div className="text-center mb-6">
                <span className="font-display font-bold text-4xl text-sky-800">{plan.price}</span>
                <span className="text-sm text-text-light ml-1">{plan.priceNote}</span>
              </div>

              <p className="text-sm text-text-main/70 text-center mb-6 min-h-[40px]">{plan.desc}</p>

              {plan.slots && (
                <div className="flex items-center justify-center gap-1.5 mb-4 px-3 py-1.5 bg-amber-50 rounded-full">
                  <AlertCircle size={12} className="text-amber-600" />
                  <span className="text-xs text-amber-700 font-medium">本月仅剩 {plan.slots} 个名额</span>
                </div>
              )}

              <ul className="space-y-3 mb-8">
                {plan.features.map((feat, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-text-main/80">
                    <span className="text-sky-400 mt-0.5 shrink-0">♡</span>
                    {feat}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => setSelectedPlan(plan)}
                className={`btn-squish w-full py-3 bg-gradient-to-r ${plan.btnColor} ${plan.btnText} rounded-full font-bold text-sm shadow-sm flex items-center justify-center gap-2`}
              >
                <Sparkles size={14} />
                选择此方案
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <p className="text-xs text-text-light">
            💡 总价 = 基础费 + 复杂工艺费 · 具体价格将在确认定制方案后告知
          </p>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedPlan && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => !submitted && setSelectedPlan(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={e => e.stopPropagation()}
              className="relative bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className={`bg-gradient-to-r ${selectedPlan.color} p-6 border-b-2 ${selectedPlan.borderColor}`}>
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{selectedPlan.emoji}</span>
                  <div>
                    <h3 className="font-display font-bold text-lg text-sky-800">{selectedPlan.name} · 预约表单</h3>
                    <p className="text-xs text-text-light">{selectedPlan.price}{selectedPlan.priceNote}</p>
                  </div>
                </div>
              </div>

              {submitted ? (
                <div className="p-10 text-center">
                  <span className="text-5xl block mb-4">🎉</span>
                  <h4 className="font-display font-bold text-xl text-sky-800 mb-2">预约成功！</h4>
                  <p className="text-sm text-text-main/70">我会尽快联系你确认定制细节哦~ 请保持联系方式畅通 ♡</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-sky-800 mb-1.5">你的昵称 *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 bg-sky-50/50 border-2 border-border-soft/30 rounded-xl text-sm focus:border-sky-300 focus:outline-none transition-colors"
                      placeholder="怎么称呼你呀~"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-sky-800 mb-1.5">联系方式 *</label>
                    <input
                      type="text"
                      required
                      value={formData.contact}
                      onChange={e => setFormData({ ...formData, contact: e.target.value })}
                      className="w-full px-4 py-2.5 bg-sky-50/50 border-2 border-border-soft/30 rounded-xl text-sm focus:border-sky-300 focus:outline-none transition-colors"
                      placeholder="手机号或邮箱"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-sky-800 mb-1.5">微信号</label>
                    <input
                      type="text"
                      value={formData.wechat}
                      onChange={e => setFormData({ ...formData, wechat: e.target.value })}
                      className="w-full px-4 py-2.5 bg-sky-50/50 border-2 border-border-soft/30 rounded-xl text-sm focus:border-sky-300 focus:outline-none transition-colors"
                      placeholder="方便后续沟通~"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-sky-800 mb-1.5">想要定制的类型 *</label>
                    <select
                      value={formData.craftType}
                      onChange={e => setFormData({ ...formData, craftType: e.target.value })}
                      className="w-full px-4 py-2.5 bg-sky-50/50 border-2 border-border-soft/30 rounded-xl text-sm focus:border-sky-300 focus:outline-none transition-colors"
                    >
                      <option>棉花娃娃</option>
                      <option>绒花缠花</option>
                      <option>钩针编织</option>
                      <option>剪纸</option>
                      <option>组合套装</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-sky-800 mb-1.5">定制要求</label>
                    <textarea
                      value={formData.requirements}
                      onChange={e => setFormData({ ...formData, requirements: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-2.5 bg-sky-50/50 border-2 border-border-soft/30 rounded-xl text-sm focus:border-sky-300 focus:outline-none transition-colors resize-none"
                      placeholder="描述一下你想要的作品吧~ 颜色、尺寸、特殊要求..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-sky-800 mb-1.5">参考图片</label>
                    <div className="border-2 border-dashed border-border-soft/50 rounded-xl p-6 text-center cursor-pointer hover:border-sky-300 transition-colors">
                      <Upload size={24} className="mx-auto text-sky-300 mb-2" />
                      <p className="text-xs text-text-light">点击上传参考图片</p>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className={`btn-squish w-full py-3 bg-gradient-to-r ${selectedPlan.btnColor} ${selectedPlan.btnText} rounded-full font-bold text-sm shadow-sm flex items-center justify-center gap-2`}
                  >
                    <Send size={14} />
                    提交预约
                  </button>
                </form>
              )}

              {!submitted && (
                <button
                  onClick={() => setSelectedPlan(null)}
                  className="absolute top-4 right-4 bg-white/80 rounded-full p-2 hover:bg-white transition-colors"
                >
                  <X size={16} />
                </button>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
