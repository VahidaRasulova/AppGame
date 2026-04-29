function DailyQuest() {
  return (
    <div className="bg-surface-container-lowest rounded-lg p-8 shadow-[0px_12px_32px_rgba(45,47,47,0.06)] border-t-8 border-secondary-container">

      <div className="flex items-center gap-3 mb-6">
        <span
          className="material-symbols-outlined text-secondary-dim text-3xl"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          assignment_turned_in
        </span>

        <h3 className="font-headline font-black text-xl uppercase tracking-tight">
          Gündəlik Tapşırıq
        </h3>
      </div>

      <div className="space-y-6">

        {/* TASK 1 */}
        <div className="bg-surface p-4 rounded-xl flex items-center gap-4">
          <div className="w-10 h-10 bg-secondary-container/20 rounded-lg flex items-center justify-center text-secondary-dim shrink-0">
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              functions
            </span>
          </div>

          <div className="grow">
            <p className="font-bold text-sm">
              2 Riyaziyyat tapşırığı həll et
            </p>

            <div className="mt-2 h-2 w-full bg-surface-container-high rounded-full">
              <div className="h-full w-[50%] bg-secondary-container rounded-full"></div>
            </div>
          </div>

          <span className="font-headline font-bold text-xs">1/2</span>
        </div>

        {/* TASK 2 */}
        <div className="bg-surface p-4 rounded-xl flex items-center gap-4 opacity-60">
          <div className="w-10 h-10 bg-tertiary/10 rounded-lg flex items-center justify-center text-tertiary shrink-0">
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              emoji_events
            </span>
          </div>

          <div className="grow">
            <p className="font-bold text-sm">
              1 oyun qazan
            </p>

            <div className="mt-2 h-2 w-full bg-surface-container-high rounded-full">
              <div className="h-full w-[0%] bg-tertiary rounded-full"></div>
            </div>
          </div>

          <span className="font-headline font-bold text-xs">0/1</span>
        </div>

      </div>

      <div className="mt-8 pt-6 border-t border-surface-variant/30 flex justify-between items-center">

        <div className="flex items-center gap-2">
          <span
            className="material-symbols-outlined text-secondary-fixed-dim"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            stars
          </span>

          <span className="font-bold text-secondary-dim">
            +50 Bonus XP
          </span>
        </div>

        <span className="text-xs font-bold text-on-surface-variant">
          Qalan vaxt: 12:45:00
        </span>

      </div>
    </div>
  );
}

export default DailyQuest;