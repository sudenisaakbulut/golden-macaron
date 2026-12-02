function Menu({ isOpen, onClose }) {
  if (!isOpen) return null

  const menuCategories = [
    {
      title: 'Klasik Makaronlar',
      desc: 'Antep fıstığı, vanilya, frambuaz ve Belçika çikolatası',
      price: '₺45 / adet',
      href: '#klasik-makaronlar',
    },
    {
      title: 'Şefin Özel Seçkisi',
      desc: 'Tuzlu karamel, gül & liçi ve mevsim meyveli lezzetler',
      price: '₺55 / adet',
      href: '#ozel-secki',
    },
    {
      title: 'Hediye Kutuları',
      desc: '6’lı, 12’li ve 24’lü altın varaklı özel kutular',
      price: '₺320’den başlayan',
      href: '#hediye-kutulari',
    },
    {
      title: 'Tartlar & Kruvasanlar',
      desc: 'Günlük taze hazırlanan çıtır kruvasan ve meyveli tartlar',
      price: '₺140 / adet',
      href: '#tart-kruvasan',
    },
  ]

  return (
    <div className="fixed inset-0 z-50 bg-navy/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Kapatma Butonu */}
      <button
        type="button"
        onClick={onClose}
        className="absolute top-6 right-8 text-cream/70 hover:text-gold text-sm uppercase tracking-[0.25em] transition cursor-pointer"
      >
        Kapat ✕
      </button>

      {/* Menü İçeriği */}
      <div className="max-w-lg w-full border border-gold/40 bg-navy p-8 sm:p-12 text-center shadow-2xl my-auto">
        <p className="font-sans text-gold/80 uppercase tracking-[0.4em] text-xs mb-2">
          Lezzet Seçkimiz
        </p>

        <h2 className="font-display italic font-bold text-cream text-4xl sm:text-5xl">
          Menü
        </h2>

        <div className="w-16 h-px bg-gold mx-auto my-6"></div>

        {/* Tamamen Alt Alta Sıralanmış Kategoriler */}
        <div className="flex flex-col space-y-6">
          {menuCategories.map((item) => (
            <a
              key={item.title}
              href={item.href}
              onClick={onClose}
              className="group flex flex-col items-center border-b border-gold/20 pb-5 last:border-none last:pb-0 transition"
            >
              <h3 className="font-serif text-gold group-hover:text-cream text-xl sm:text-2xl tracking-wide transition">
                {item.title}
              </h3>

              <p className="font-sans text-cream/75 font-light text-xs sm:text-sm leading-relaxed mt-1 max-w-sm">
                {item.desc}
              </p>

              <span className="font-sans text-cream/90 text-xs tracking-[0.2em] uppercase mt-2">
                {item.price}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Menu