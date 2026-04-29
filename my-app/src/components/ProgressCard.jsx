export default function ProgressCard() {
  return (
    <div className="bg-surface-container-lowest rounded-xl p-6 pillow-shadow space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <span className="bg-primary text-on-primary px-4 py-1 rounded-full text-sm font-bold tracking-wider">
            LEVEL 5
          </span>
          <h3 className="font-headline text-xl font-bold mt-2">
            Mənim Tərəqqim
          </h3>
        </div>
        <span className="text-primary font-bold">
          1,450 / 2,000 XP
        </span>
      </div>

      <div className="h-6 w-full bg-surface-container-highest rounded-full overflow-hidden relative">
        <div className="h-full w-[72%] bg-gradient-to-r rounded-full from-tertiary to-tertiary-fixed relative flex items-center justify-end pr-2">
          <span className="material-symbols-outlined text-white text-sm">
            stars
          </span>
        </div>
      </div>

      <div>
        <h4 className="font-headline text-base font-bold mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary">
            military_tech
          </span>
          Nişanlar
        </h4>

        <div className="grid grid-cols-4 gap-3">
          <div className="aspect-square bg-surface-container-low rounded-lg flex flex-col items-center justify-center p-2">
            <span className="material-symbols-outlined text-secondary text-3xl">
              calculate
            </span>
          </div>

          <div className="aspect-square bg-surface-container-low rounded-lg flex flex-col items-center justify-center p-2">
            <span className="material-symbols-outlined text-secondary text-3xl">
              bolt
            </span>
          </div>

          <div className="aspect-square bg-surface-container-low rounded-lg flex flex-col items-center justify-center p-2">
            <span className="material-symbols-outlined text-secondary text-3xl">
              menu_book
            </span>
          </div>

          <div className="aspect-square bg-surface-container-highest/50 rounded-lg flex flex-col items-center justify-center p-2 opacity-40 grayscale">
            <span className="material-symbols-outlined text-outline text-3xl">
              lock
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}