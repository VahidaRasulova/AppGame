function QuoteCard() {
  return (
    <div className="bg-white/50 backdrop-blur-sm rounded-lg p-6 relative overflow-hidden h-48 border border-white/50 shadow-sm">

      <p className="text-sm font-bold text-primary mb-4 italic">
        "Hər gün yeni bir macəra gözləyir!"
      </p>

      <img
        className="absolute -bottom-4 -right-4 w-40 h-40 object-contain"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAehaiNSH9oYbRiEGVzV_2LKoOK3BZEIEbS7unHHZlI9rJqRRiqwFS78EjaQk3q-kSxE2nS-OsGuKwU8myJDk_wRuOTRnkDrkaOtboR9A887W0m9_TEWdO0ny2c_RuztVdvA3chyQp4IntxvFtMhZGCaShI_bUUVhviwNew_v3JizzVtoWFEXZnpoSbyAPItyvcGEU2h-fChVe-78yxBJXRYJb5le74KB5MPpzjgobOIXDztWbw8K4v18-g12i3SKM0Cl9vpQMPD5oK"
        alt="Playful character"
      />
    </div>
  );
}

export default QuoteCard;