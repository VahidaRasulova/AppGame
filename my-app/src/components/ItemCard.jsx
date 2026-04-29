export default function ItemCard({ type, title, price, img }) {
  if (type === "selected") {
    return (
      <div className="bg-primary/5 border-2 border-primary rounded-xl p-4 flex flex-col items-center gap-3 relative overflow-hidden">
        <div className="absolute top-2 right-2 bg-primary text-on-primary text-[10px] font-bold px-2 py-1 rounded-full uppercase">
          Seçilib
        </div>

        <div className="w-24 h-24 bg-white rounded-lg flex items-center justify-center p-2 pillow-shadow">
          <img src={img} />
        </div>

        <div className="text-center">
          <p className="font-bold text-on-surface">{title}</p>
          <p className="text-primary text-sm font-bold">Sahibdir</p>
        </div>
      </div>
    );
  }

  if (type === "locked") {
    return (
      <div className="bg-surface-container-low rounded-xl p-4 flex flex-col items-center gap-3 relative">
        <div className="absolute inset-0 bg-surface-container/60 backdrop-blur-[2px] z-10 flex items-center justify-center rounded-xl">
          <div className="bg-white/90 p-2 rounded-full shadow-lg">
            <span className="material-symbols-outlined text-outline">lock</span>
          </div>
        </div>

        <div className="w-24 h-24 bg-white/40 rounded-lg flex items-center justify-center p-2 grayscale">
          <img src={img} />
        </div>

        <div className="text-center">
          <p className="font-bold text-on-surface-variant">{title}</p>
          <p className="text-outline text-sm font-bold uppercase">Kilidli</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface-container-low hover:bg-surface-container-high rounded-xl p-4 flex flex-col items-center gap-3 transition-colors cursor-pointer">
      <div className="w-24 h-24 bg-white/60 rounded-lg flex items-center justify-center p-2">
        <img src={img} />
      </div>

      <div className="text-center">
        <p className="font-bold text-on-surface">{title}</p>

        <div className="flex items-center justify-center gap-1 mt-1 bg-secondary-container px-3 py-1 rounded-full">
          <span className="material-symbols-outlined text-sm">toll</span>
          <span className="text-sm font-bold text-on-secondary-container">
            {price} Coins
          </span>
        </div>
      </div>
      
    </div>
    
  );
}