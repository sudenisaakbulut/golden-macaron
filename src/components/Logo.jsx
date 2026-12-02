function Logo() {
  return (
    <div className="text-center">
      <span className="block font-serif text-gold text-4xl md:text-5xl font-light tracking-[0.25em] uppercase">
        Golden Macaron
      </span>

      <div className="flex items-center justify-center gap-4 mt-3">
        <span className="w-10 h-px bg-gold/60"></span>
        <span className="font-serif italic text-cream/80 text-xl">
          Pâtisserie
        </span>
        <span className="w-10 h-px bg-gold/60"></span>
      </div>
    </div>
  )
}

export default Logo