function Footer() {
  return (
    <footer className="bg-navy text-cream border-t border-gold/30 py-6 px-6 w-full shrink-0">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-center">
        
        {/* 1. Marka Adı & Slogan */}
        <div>
          <span className="font-serif text-gold text-base tracking-[0.2em] uppercase block">
            Golden Macaron
          </span>
          <p className="font-sans text-cream/60 text-[11px] font-light mt-0.5">
            Kadıköy, İstanbul — Fransız Makaron Sanatı
          </p>
        </div>

        {/* İnce Altın Dikey Çizgi */}
        <div className="hidden md:block w-px h-8 bg-gold/25"></div>

        {/* 2. Tıklanabilir E-posta */}
        <div>
          <span className="font-sans text-cream/50 uppercase tracking-widest text-[10px] block mb-0.5">
            İletişim & Sipariş
          </span>
          <a
            href="mailto:info@goldenmacaron.com"
            className="font-sans text-cream/90 hover:text-gold text-xs tracking-wider transition border-b border-transparent hover:border-gold pb-0.5"
          >
            info@goldenmacaron.com
          </a>
        </div>

        {/* İnce Altın Dikey Çizgi */}
        <div className="hidden md:block w-px h-8 bg-gold/25"></div>

        {/* 3. Telif Hakkı */}
        <div className="font-sans text-cream/60 text-[11px] font-light tracking-wide">
          © {new Date().getFullYear()} Golden Macaron.
          <span className="block text-cream/45 text-[10px] mt-0.5">
            Tüm hakları saklıdır.
          </span>
        </div>

      </div>
    </footer>
  )
}

export default Footer