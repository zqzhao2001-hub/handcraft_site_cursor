import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Package, Scissors, Truck, Gift, CheckCircle2, Clock } from 'lucide-react'

const steps = [
  { icon: CheckCircle2, label: '已下单', emoji: '📝' },
  { icon: Scissors, label: '制作中', emoji: '✂️' },
  { icon: Package, label: '质检包装', emoji: '🎁' },
  { icon: Truck, label: '已发货', emoji: '🚚' },
  { icon: Gift, label: '已送达', emoji: '💝' },
]

const mockOrders = {
  'AT2024001': { step: 2, name: '樱花兔兔棉花娃娃', date: '2024-03-15', note: '正在缝制小裙子~' },
  'AT2024002': { step: 4, name: '牡丹发簪', date: '2024-03-10', note: '已签收，感谢等待！' },
  'AT2024003': { step: 1, name: '彩虹小熊钩针', date: '2024-03-18', note: '正在选配颜色中~' },
}

export default function OrderTracker() {
  const [orderNo, setOrderNo] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState(false)

  const handleSearch = (e) => {
    e.preventDefault()
    const trimmed = orderNo.trim().toUpperCase()
    if (mockOrders[trimmed]) {
      setResult({ no: trimmed, ...mockOrders[trimmed] })
      setError(false)
    } else {
      setResult(null)
      setError(true)
    }
  }

  return (
    <section id="tracker" className="relative py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block text-3xl mb-3 animate-float">📦</span>
          <h2 className="font-handwrite text-4xl text-sky-800 mb-3">进度查询</h2>
          <p className="text-text-light text-sm font-display">Order Tracker ♡ 看看你的宝贝做到哪了</p>
          <div className="lace-border mx-auto max-w-xs mt-6" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-white/70 backdrop-blur-sm rounded-3xl p-8 border-2 border-border-soft/30 kawaii-shadow notebook-page"
        >
          <div className="washi-tape washi-tape-yellow absolute -top-3 left-10 -rotate-3 w-20 h-6" />

          <form onSubmit={handleSearch} className="flex gap-3 mb-8">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-light" />
              <input
                type="text"
                value={orderNo}
                onChange={(e) => { setOrderNo(e.target.value); setError(false); }}
                className="w-full pl-10 pr-4 py-3 bg-sky-50/50 border-2 border-border-soft/30 rounded-2xl text-sm focus:border-sky-300 focus:outline-none transition-colors"
                placeholder="输入订单号~ 试试 AT2024001"
              />
            </div>
            <button
              type="submit"
              className="btn-squish px-6 py-3 bg-gradient-to-r from-sky-200 to-sky-300 text-sky-800 rounded-2xl font-bold text-sm whitespace-nowrap"
            >
              查询 ✿
            </button>
          </form>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-6"
            >
              <span className="text-4xl block mb-3">🔍</span>
              <p className="text-sm text-text-main/60">没有找到这个订单呢... 请检查一下订单号哦~</p>
            </motion.div>
          )}

          {result && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex items-center justify-between mb-8 p-4 bg-cream-yellow/20 rounded-2xl border border-warm-yellow/20">
                <div>
                  <p className="font-display font-bold text-sky-800">{result.name}</p>
                  <p className="text-xs text-text-light mt-1">订单号: {result.no} · 下单日期: {result.date}</p>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-sky-100 rounded-full">
                  <Clock size={12} className="text-sky-600" />
                  <span className="text-xs font-medium text-sky-700">{steps[result.step].label}</span>
                </div>
              </div>

              <div className="relative">
                <div className="absolute top-6 left-0 right-0 h-1 bg-sky-100 rounded-full mx-8" />
                <div
                  className="absolute top-6 left-0 h-1 bg-gradient-to-r from-sky-300 to-sky-400 rounded-full mx-8 transition-all duration-700"
                  style={{ width: `${(result.step / (steps.length - 1)) * 100}%`, maxWidth: 'calc(100% - 64px)' }}
                />

                <div className="relative flex justify-between">
                  {steps.map((step, i) => (
                    <div key={i} className="flex flex-col items-center z-10">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center text-xl mb-2 transition-all duration-500 ${
                          i <= result.step
                            ? 'bg-gradient-to-br from-sky-200 to-sky-300 shadow-md shadow-sky-200/50 scale-110'
                            : 'bg-white border-2 border-sky-100'
                        }`}
                      >
                        {i <= result.step ? step.emoji : <span className="text-lg opacity-30">{step.emoji}</span>}
                      </div>
                      <span className={`text-xs font-medium ${i <= result.step ? 'text-sky-700' : 'text-text-light'}`}>
                        {step.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {result.note && (
                <div className="mt-8 p-4 bg-sky-50/50 rounded-2xl border border-sky-100 flex items-start gap-3">
                  <span className="text-lg">💬</span>
                  <div>
                    <p className="text-xs font-medium text-sky-700 mb-1">手作娘说：</p>
                    <p className="text-sm text-text-main/70">{result.note}</p>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {!result && !error && (
            <div className="text-center py-8">
              <span className="text-5xl block mb-4 opacity-30">📮</span>
              <p className="text-sm text-text-light">输入订单号查看你的手作宝贝进度~</p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
