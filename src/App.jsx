import { useState } from 'react'
import Header from './components/Header'
import Logo from './components/Logo'
import About from './components/About'
import Location from './components/Location'
import Menu from './components/Menu'
import Footer from './components/Footer'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="bg-navy w-full overflow-x-hidden text-cream">
      {/* Üst Sabit Menü */}
      <Header onOpenMenu={() => setIsMenuOpen(true)} />

      {/* Açılır Menü Penceresi */}
      <Menu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      {/* Ana Sayfa */}
      <section
        id="anasayfa"
        style={{ backgroundImage: "url('/images/vitrin.jpg')" }}
        className="relative h-screen w-full bg-cover bg-center flex items-center justify-center text-center px-6 overflow-hidden"
      >
        <div className="absolute inset-0 bg-navy/60 backdrop-blur-[1px] z-10"></div>

        <div className="relative z-20 flex flex-col items-center w-full max-w-2xl pt-16">
          <Logo />

          <h1 className="font-display italic font-bold text-gold text-5xl sm:text-6xl md:text-7xl mt-8">
            Hoş geldiniz
          </h1>

          <p className="font-sans text-cream/95 font-light max-w-md mt-5 text-sm md:text-base">
            Tatlı bir mola için doğru adrestesiniz.
          </p>

          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            className="mt-10 w-full max-w-xs border border-gold text-gold py-3.5 px-12 uppercase tracking-[0.25em] text-xs md:text-sm hover:bg-gold hover:text-navy transition duration-300 cursor-pointer"
          >
            Şimdi keşfet
          </button>
        </div>
      </section>

      {/* Hakkımızda Bölümü */}
      <section id="hakkimizda">
        <About />
      </section>

      {/* İletişim + Footer (Resmi Tam Yayan ve Tek Ekrana Sığan Alan) */}
      <div
        id="iletisim"
        className="scroll-mt-16 min-h-screen md:h-screen w-full flex flex-col justify-between bg-navy overflow-hidden"
      >
        <div className="flex-1 w-full h-full flex">
          <Location />
        </div>
        <Footer />
      </div>
    </div>
  )
}

export default App