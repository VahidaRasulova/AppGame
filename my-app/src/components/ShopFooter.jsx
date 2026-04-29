export default function ShopFooter() {
  return (
    <div className="mt-8 pt-6 border-t border-surface-container flex justify-between items-center">
      <div className="text-on-surface-variant">
        <span className="font-bold block">Ümumi Dəyər:</span>
        <div className="flex items-center gap-1 text-primary font-extrabold text-lg">
          <span className="material-symbols-outlined">toll</span>
          0 Coins
        </div>
      </div>

      <button className="bg-primary text-on-primary font-headline font-bold px-8 py-4 rounded-xl shadow-lg hover:brightness-110 active:scale-95 transition-all">
        Dəyişiklikləri Saxla
      </button>
    </div>
  );
}