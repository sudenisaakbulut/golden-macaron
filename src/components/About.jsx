function About() {
  const features = [
    {
      title: 'Geniş çeşit',
      text: 'Macaron ve kruvasandan tart, pasta ve çikolataya uzanan zengin bir vitrin.',
      image: '/images/cesit.jpg',
    },
    {
      title: 'Günlük taze',
      text: 'Her ürün gün içinde özenle hazırlanır ve tazeyken sunulur.',
      image: '/images/taze.jpg',
    },
    {
      title: 'Seçme malzeme',
      text: 'Özenle seçilmiş, kaliteli malzemelerle üretilir.',
      image: '/images/malzeme.jpg',
    },
  ]

  return (
    <section
      id="hakkimizda"
      className="scroll-mt-16 bg-mink-light min-h-screen md:h-screen flex flex-col justify-center pt-20 pb-8 px-6 overflow-hidden"
    >
      {/* Üst Hikâyemiz & Başlık Alanı */}
      <div className="max-w-3xl mx-auto text-center">
        <p className="font-sans text-navy/60 uppercase tracking-[0.4em] text-[11px] mb-2">
          Hikâyemiz
        </p>

        <h2 className="font-display italic font-bold text-navy text-3xl md:text-4xl">
          Hakkımızda
        </h2>

        <div className="w-14 h-px bg-gold mx-auto my-4"></div>

        <p className="font-sans text-navy/80 font-light text-xs sm:text-sm leading-relaxed">
          Golden Macaron, Kadıköy’de tatlıya duyulan sevgiyle doğdu. Vitrinimizde
          macaronların yanı sıra tartlar, pastalar, çikolatalar ve her sabah
          fırından yeni çıkan kruvasan çeşitleri sizi bekliyor.
        </p>

        <p className="font-sans text-navy/80 font-light text-xs sm:text-sm leading-relaxed mt-2">
          Fransız pastacılığının inceliğini yerel lezzetlerin sıcaklığıyla
          buluşturuyoruz. Bizim için tatlı, sadece bir lezzet değil; paylaşılan
          küçük bir mutluluk.
        </p>
      </div>

      {/* 3 Özellik ve Altlarında Küçültülmüş Resimler */}
      <div className="max-w-5xl w-full mx-auto grid gap-6 md:grid-cols-3 mt-8 text-center">
        {features.map((item) => (
          <div key={item.title} className="group flex flex-col items-center">
            <div className="w-8 h-px bg-gold mx-auto mb-3"></div>

            <h3 className="font-serif text-navy text-xl tracking-wide">
              {item.title}
            </h3>

            <p className="font-sans text-navy/70 font-light text-xs leading-relaxed mt-1.5 max-w-xs">
              {item.text}
            </p>

            {/* Yazıların Altındaki Kompakt Resim */}
            <div className="w-full max-w-[240px] h-28 md:h-32 overflow-hidden border border-gold/40 shadow-sm mt-3.5 bg-navy/5">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default About