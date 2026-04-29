
function Games() {
  return (
    <main className="pt-28 pb-32 px-8 min-h-screen max-w-[1200px] mx-auto grid grid-cols-12 gap-8 mt-5">
                    <section className="col-span-12 lg:col-span-7 flex flex-col gap-6">
                        <div className="bg-white rounded-xl p-8 pillow-shadow">
                            <div className="grid grid-cols-5 grid-rows-5 gap-3 aspect-square max-w-[600px] mx-auto relative">
                                <div className="bg-surface-container-low rounded-lg flex items-center justify-center">
                                    <img alt="Robot" className="w-16 h-16 z-10" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMLJ78A4LgeD5BrdNWXEv9j_9JjvJqPW2W8ipIHSkgr-gYcT77puzXzkqxdWID_dkp-YfLpbQ8lYyAaZO_9m6jpWQeJq_8FhTOXz1QY81j54huGpSleWFXwSXmG_yo8X3UwF9IL11P9hQ_EAm86wvzQXkp6bKwGyv1Tw1S1A8KoHi-GYd-DXBppDDOUemM8Cr1Nv1rM1o2IBn72nCk2COPuI5hXWgRro3hAoUS8aXoQ8HM-2GoHYewbmWcLg0bytVm4XcBe65Foiyq"/>
                                </div>
                                {[...Array(23)].map((_, i) => <div key={i} className="bg-surface-container-high rounded-lg"></div>)}
                                <div className="bg-secondary-container rounded-lg flex items-center justify-center shadow-lg"><span className="material-symbols-outlined text-secondary-dim text-5xl" style={{fontVariationSettings: "'FILL' 1"}}>emoji_events</span></div>
                            </div>
                        </div>
                    </section>
                    <section className="col-span-12 lg:col-span-5 flex flex-col gap-6">
                        <div className="bg-primary-container/20 p-6 rounded-xl">
                            <h3 className="font-headline font-bold text-xl mb-2">Sənin Tapşırığın</h3>
                            <p>Robotu hədəfə çatdırmaq üçün blokları ardıcıl düz. Unutma, hər blok bir addımı təmsil edir!</p>
                        </div>
                        <div className="bg-white rounded-xl p-8 pillow-shadow flex flex-col min-h-[500px]">
                            <div className="grow flex gap-6">
                                <div className="w-1/3 flex flex-col gap-4">
                                    <div className="bg-primary text-on-primary p-3 rounded-lg lego-notch-bottom cursor-pointer"><span className="font-bold text-sm">İrəli get</span></div>
                                    <div className="bg-tertiary text-on-tertiary p-3 rounded-lg lego-notch-bottom cursor-pointer"><span className="font-bold text-sm">Sola dön</span></div>
                                    <div className="bg-secondary-container p-3 rounded-lg lego-notch-bottom cursor-pointer"><span className="font-bold text-sm">Təkrarla</span></div>
                                </div>
                                <div className="w-2/3 bg-surface-container-low rounded-xl p-6 border-4 border-dashed border-outline-variant/30">
                                    <div className="bg-primary text-on-primary p-4 rounded-lg lego-notch-top lego-notch-bottom mb-2 flex items-center gap-4">
                                        <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center font-bold text-xs">1</div>
                                        <span className="font-bold">İrəli get</span>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-8 pt-8 border-t flex gap-4">
                                <button className="bg-primary text-on-primary grow py-5 rounded-xl font-black text-2xl shadow-[0px_8px_0px_#002e51]">BAŞLA</button>
                                <button className="bg-error-container p-5 rounded-xl"><span className="material-symbols-outlined text-3xl">refresh</span></button>
                            </div>
                        </div>
                    </section>
                </main>
  )
}

export default Games