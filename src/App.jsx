import FloatingDecorations from './components/FloatingDecorations'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CraftCategories from './components/CraftCategories'
import Gallery from './components/Gallery'
import Pricing from './components/Pricing'
import OrderTracker from './components/OrderTracker'
import Materials from './components/Materials'
import Reviews from './components/Reviews'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-sky-cream relative">
      <FloatingDecorations />
      <Navbar />
      <main className="relative z-10">
        <Hero />

        <div className="lace-border max-w-4xl mx-auto" />
        <CraftCategories />

        <div className="lace-border-pink max-w-4xl mx-auto" />
        <Gallery />

        <div className="lace-border max-w-4xl mx-auto" />
        <Pricing />

        <div className="lace-border-pink max-w-4xl mx-auto" />
        <OrderTracker />

        <div className="lace-border max-w-4xl mx-auto" />
        <Materials />

        <div className="lace-border-pink max-w-4xl mx-auto" />
        <Reviews />
      </main>
      <Footer />
    </div>
  )
}
