import { Heart, MessageCircle, Instagram, Mail, ArrowUp } from 'lucide-react'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-white/60 backdrop-blur-sm border-t-2 border-border-soft/20">
      <div className="lace-border" />

      <div className="max-w-6xl mx-auto px-4 pt-12 pb-8">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🧸</span>
              <div>
                <h3 className="font-display font-bold text-sky-800">Amongtrees & Crafts</h3>
                <p className="text-[10px] text-text-light">手作工坊 ✿</p>
              </div>
            </div>
            <p className="text-sm text-text-main/70 leading-relaxed">
              一针一线，编织温暖。每一件手作都承载着独一无二的心意，希望能为你的生活增添一份小小的美好 ♡
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold text-sky-800 mb-4">快速导航</h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: '手作分类', href: '#crafts' },
                { label: '作品集', href: '#gallery' },
                { label: '预约定制', href: '#pricing' },
                { label: '进度查询', href: '#tracker' },
                { label: '材料博物馆', href: '#materials' },
                { label: '回到顶部', href: '#home' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-text-main/60 hover:text-sky-600 transition-colors py-1"
                >
                  ♡ {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-sky-800 mb-4">联系手作娘</h4>
            <div className="space-y-3">
              <a href="#" className="flex items-center gap-3 text-sm text-text-main/60 hover:text-sky-600 transition-colors">
                <div className="w-8 h-8 bg-green-50 rounded-full flex items-center justify-center">
                  <MessageCircle size={14} className="text-green-500" />
                </div>
                微信: amongtrees_craft
              </a>
              <a href="#" className="flex items-center gap-3 text-sm text-text-main/60 hover:text-sky-600 transition-colors">
                <div className="w-8 h-8 bg-pink-50 rounded-full flex items-center justify-center">
                  <Instagram size={14} className="text-pink-500" />
                </div>
                小红书: @手作娘Amongtrees
              </a>
              <a href="#" className="flex items-center gap-3 text-sm text-text-main/60 hover:text-sky-600 transition-colors">
                <div className="w-8 h-8 bg-sky-50 rounded-full flex items-center justify-center">
                  <Mail size={14} className="text-sky-500" />
                </div>
                hello@amongtrees.craft
              </a>
            </div>
          </div>
        </div>

        <div className="lace-border-pink mb-6" />

        <div className="flex items-center justify-between">
          <p className="text-xs text-text-light flex items-center gap-1">
            © 2024 Amongtrees & Crafts · Made with <Heart size={10} className="text-soft-pink" fill="currentColor" /> and many threads
          </p>
          <button
            onClick={scrollToTop}
            className="btn-squish w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center hover:bg-sky-200 transition-colors"
          >
            <ArrowUp size={16} className="text-sky-600" />
          </button>
        </div>
      </div>
    </footer>
  )
}
