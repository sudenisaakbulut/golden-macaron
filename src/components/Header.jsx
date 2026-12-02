function Header({ onOpenMenu }) {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-navy/80 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-6">
        <span className="font-serif text-cream text-2xl tracking-[0.2em] uppercase">
          Golden Macaron
        </span>

        <nav className="hidden md:flex items-center gap-10">
          <a
            href="#"
            className="font-sans text-cream/80 hover:text-gold uppercase tracking-widest text-xs transition"
          >
            Ana Sayfa
          </a>
          <a
            href="#hakkimizda"
            className="font-sans text-cream/80 hover:text-gold uppercase tracking-widest text-xs transition"
          >
            Hakkımızda
          </a>
          <button
            type="button"
            onClick={onOpenMenu}
            className="font-sans text-cream/80 hover:text-gold uppercase tracking-widest text-xs transition cursor-pointer"
          >
            Menü
          </button>
          <a
            href="#iletisim"
            className="font-sans text-cream/80 hover:text-gold uppercase tracking-widest text-xs transition"
          >
            İletişim
          </a>
        </nav>
      </div>

      <div className="h-px bg-gold/30"></div>
    </header>
  )
}

export default Header