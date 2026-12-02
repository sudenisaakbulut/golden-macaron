function MacaronIcon() {
  return (
    <svg viewBox="0 0 64 64" className="w-14 h-14" fill="none">
      {/* Üst kabuk */}
      <path
        d="M8 30 C8 14 20 6 32 6 C44 6 56 14 56 30 Z"
        fill="#C9A24D"
      />
      {/* Krema */}
      <rect x="6" y="31" width="52" height="7" rx="3.5" fill="#CFE3D2" />
      {/* Alt kabuk */}
      <path
        d="M8 39 H56 C56 51 46 58 32 58 C18 58 8 51 8 39 Z"
        fill="#C9A24D"
      />
    </svg>
  )
}

export default MacaronIcon