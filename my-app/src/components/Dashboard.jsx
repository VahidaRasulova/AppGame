import Card from "./Card";
import DailyQuest from "./DailyQuest";
import QuoteCard from "./QuoteCard";

function Dashboard() {
  return (
    <main className="min-h-screen pt-28 pb-32 px-6 bg-gradient-to-b from-[#e0f2fe] via-[#f0f9ff] to-[#ecfccb] relative overflow-hidden">
      <div className="absolute top-40 -left-20 w-96 h-96 bg-white/40 blur-3xl rounded-full"></div>
      <div className="absolute bottom-20 -right-20 w-80 h-80 bg-tertiary-container/30 blur-3xl rounded-full"></div>
      <div className="max-w-6xl mx-auto relative z-10">

        <div className="mb-12 bg-surface-container-lowest p-6 rounded-xl shadow-[0px_12px_32px_rgba(45,47,47,0.06)]">
          <div className="flex justify-between items-end mb-3">
            <h2 className="font-headline font-extrabold text-2xl text-primary">Macəra Tərəqqisi</h2>
            <span className="font-headline font-bold text-on-surface-variant">2,450 / 3,000 XP</span>
          </div>
          <div className="h-6 w-full bg-surface-container-highest rounded-full overflow-hidden relative">
            <div className="h-full w-[81%] bg-gradient-to-r from-tertiary to-tertiary-fixed rounded-full relative">
              <div className="absolute right-2 top-1/2 -translate-y-1/2">
                <span className="material-symbols-outlined text-on-tertiary text-sm"
                  style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* LEFT GRID */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">

            <Card
              icon="smart_toy"
              title="Labirint"
              desc="Robotu çıxışa çatdır!"
              stage="3/10"
              color="bg-blue-500"
              iconColor="text-white"
              badgeColor="bg-primary/10"
              textColor="text-primary"
              buttonText="Oyna"
              buttonVariant="primary"
            />

            <Card
              icon="calculate"
              title="Riyaziyyat Macərası"
              desc="Rəqəmlərin sirrini aç."
              stage="Mərhələ 5/10"
              color="bg-secondary-container"
              iconColor="text-on-secondary-container"
              badgeColor="bg-secondary/10"
              textColor="text-secondary"
              buttonText="Oyna"
              buttonVariant="secondary"
            />

            <Card
              icon="spellcheck"
              title="Hərf & Dil"
              desc="Sözləri kəşf et!"
              stage="Mərhələ 2/10"
              color="bg-error-container"
              iconColor="text-on-error-container"
              badgeColor="bg-error/10"
              textColor="text-error"
              buttonText="Oyna"
              buttonVariant="error"
            />

            <Card
              icon="extension"
              title="Puzzle & Məntiq"
              desc="Hissələri birləşdir."
              stage="Mərhələ 8/10"
              color="bg-tertiary"
              iconColor="text-on-tertiary"
              badgeColor="bg-tertiary/10"
              textColor="text-tertiary"
              buttonText="Oyna"
              buttonVariant="tertiary"
            />



            {/* BIG CARD */}
            <div className="sm:col-span-2 group relative bg-surface-container-lowest rounded-lg p-6 shadow-[0px_12px_32px_rgba(45,47,47,0.06)] border-2 border-primary/10 overflow-hidden">

              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">

                <div className="w-20 h-20 bg-primary-container rounded-lg flex items-center justify-center text-on-primary-container shadow-lg shrink-0">
                  <span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                    architecture
                  </span>
                </div>

                <div className="grow">
                  <h3 className="font-headline font-extrabold text-2xl mb-1">
                    Oyun Qurucu
                  </h3>

                  <p className="text-on-surface-variant text-base mb-4">
                    Öz dünyanı yarat və dostlarınla bölüş!
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold">
                      Yaradıcılıq Rejimi
                    </span>

                    <button className="bg-primary-container text-on-primary-container px-8 py-3 rounded-xl font-extrabold shadow-lg hover:scale-105 active:scale-95 transition-all">
                      Yaratmağa Başla
                    </button>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* RIGHT SIDEBAR (eyni qalır) */}
          <div className="lg:col-span-4 space-y-8">

            <DailyQuest />

            <QuoteCard />

          </div>

        </div>
      </div>
    </main>
  );
}

export default Dashboard;