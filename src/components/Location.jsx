function Location() {
  return (
    <section
      style={{ backgroundImage: "url('/images/shop.jpg')" }}
      className="relative w-full h-full bg-cover bg-[center_72%] flex items-center justify-center text-center px-6 py-12 overflow-hidden"
    >
      {/* Yazıların Net Okunması İçin Lacivert Karartma Katmanı */}
      <div className="absolute inset-0 bg-navy/60 backdrop-blur-[1px] z-0"></div>

      {/* Resim Üzerindeki Ortalanmış Yazılar ve Haritada Gör Butonu */}
      <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
        <div className="flex items-center justify-center gap-4 mb-5">
          <span className="w-10 h-px bg-gold/60"></span>
          <span className="font-sans text-gold uppercase tracking-[0.35em] text-xs">
            Bizi Ziyaret Edin
          </span>
          <span className="w-10 h-px bg-gold/60"></span>
        </div>

        <h2 className="font-display italic font-bold text-cream text-4xl sm:text-5xl md:text-6xl">
          Tatlıya dair her şey
        </h2>

        <p className="font-sans text-cream/90 font-light text-sm sm:text-base mt-5 leading-relaxed">
          Caferağa Mahallesi, Moda Caddesi No: 48
          <span className="block mt-1">Kadıköy / İstanbul</span>
        </p>

        <p className="font-sans text-gold/90 font-light text-xs sm:text-sm tracking-widest uppercase mt-3">
          Her gün 10:00 – 22:00
        </p>

        {/* Haritada Gör Butonu */}
        <a
          href="https://maps.google.com/?q=Moda+Caddesi+Kadikoy+Istanbul"
          target="_blank"
          rel="noreferrer"
          className="mt-7 inline-block border border-gold text-gold hover:bg-gold hover:text-navy px-8 py-3 text-xs uppercase tracking-[0.25em] transition duration-300"
        >
          Haritada Gör
        </a>
      </div>
    </section>
  )
}

export default Location