
function ParentPanel() {
  return (
    <main className="max-w-7xl mx-auto px-6 pt-24 pb-32 mt-5">
                    <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                        <div>
                            <h1 className="font-headline font-extrabold text-4xl text-on-surface mb-2">Valideyn Paneli</h1>
                            <p className="text-on-surface-variant text-lg">Ali is doing great in Math!</p>
                        </div>
                        <div className="flex items-center gap-3 bg-surface-container-low p-2 rounded-xl">
                            <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm">
                                <div className="w-8 h-8 rounded-md overflow-hidden">
                                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsVGa2L02D7_y0Uxt5V7oX2v6kQc5CvXSn6l56phdpCB2H69N-zHjw-cEeswQRbfABCAxumN5I_Inv1-fr8m8XdABMPz8bYP7KAIUrCCgYZSyXzKv_zlUhPhDXXLiHpz_1eIJv4XtKJcF9lgwr22Lr0bbz03B8OlvhrGJi9GHlMc_RlyciiGFQbNSHf-tc_EqCGAHjrkS9sn96uTkQuuJkXgxHrKCyTaIWILb7yasMh8iegIGvmMiF5qRP79VM_GkJPjxmfQoyuELA"/>
                                </div>
                                <span className="font-bold">Ali</span>
                            </button>
                            <button className="w-8 h-8 flex items-center justify-center rounded-full bg-primary-container"><span className="material-symbols-outlined text-sm">add</span></button>
                        </div>
                    </section>
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                        <div className="md:col-span-4 bg-white p-6 rounded-xl shadow-sm">
                            <span className="material-symbols-outlined text-primary text-3xl">schedule</span>
                            <p className="mt-4 font-medium">Time Played Today</p>
                            <h2 className="text-4xl font-black">42 mins</h2>
                        </div>
                        <div className="md:col-span-8 bg-white p-8 rounded-xl shadow-sm">
                            <h3 className="font-bold text-xl mb-6">Learning Breakdown</h3>
                            <div className="flex items-center gap-12">
                                <div className="w-32 h-32 rounded-full border-[16px] border-primary flex items-center justify-center font-black text-2xl">45%</div>
                                <div className="space-y-4 grow">
                                    <div className="flex justify-between font-bold"><span>Mathematics</span><span>45%</span></div>
                                    <div className="flex justify-between font-bold"><span>Logic</span><span>30%</span></div>
                                </div>
                            </div>
                        </div>
                        <div className="md:col-span-12 bg-white p-8 rounded-xl shadow-sm">
                            <h3 className="font-bold text-xl mb-8">Recent Activity</h3>
                            <div className="space-y-4">
                                {[
                                    { game: "Galactic Addition", cat: "Math", dur: "15 mins" },
                                    { game: "Logic Bot 3000", cat: "Logic", dur: "12 mins" }
                                ].map((act, i) => (
                                    <div key={i} className="flex justify-between items-center py-4 border-b">
                                        <div className="font-bold">{act.game}</div>
                                        <div className="px-3 py-1 bg-blue-100 rounded-full text-xs font-bold">{act.cat}</div>
                                        <div className="text-on-surface-variant">{act.dur}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </main>
  )
}

export default ParentPanel