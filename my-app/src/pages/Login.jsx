import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";

function Login() {
    const navigate = useNavigate();
    return (
        <main className="w-full min-h-screen flex items-center justify-center p-4 mt-20">
            <div className="w-full max-w-5xl flex flex-col md:flex-row gap-8 items-center justify-center">
                <div className="hidden md:flex flex-col items-center justify-center w-1/2 p-8 text-center">
                    <div className="relative w-full aspect-square max-w-md">
                        <div className="absolute -top-4 -left-4 w-24 h-24 bg-tertiary-fixed/30 rounded-full blur-3xl"></div>
                        <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-primary-fixed/20 rounded-full blur-3xl"></div>
                        <img alt="Explorer" className="relative z-10 w-full h-full object-contain transform -rotate-3" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqnF8VLc3RulRXSzgF7aNMO4h7aHM-5hcywuuL_gLewvCCpqmCydT9ev5uyHadQ0ie37U__f-ZNwFmS1ZrqZfFT16xd27nJRgBDc784lbg3Ue5b9xUVhd9Q-MQj9bml-w0mmaEoacJ_qyRScNfCQ5t1yrWJMSRqD76CvAWerUNLIC4vXiYSyCca7hTHLn-l0AKeCTByjHaeF8oLogeU7GjP1qNDQ40SjbVX9-qmANW8H_wuspuIm1w2k9d0UwwivMwPIdUGP-n2xqj" />
                        <div className="absolute bottom-4 -right-12 z-20 bg-surface-container-lowest p-6 rounded-lg pillow-shadow transform rotate-6 hidden lg:block">
                            <div className="flex items-center gap-3 text-left">
                                <div className="w-10 h-10 bg-secondary-container rounded-md flex items-center justify-center"><span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span></div>
                                <div><p className="font-headline font-bold text-sm">Yeni Macəra!</p><p className="text-xs text-on-surface-variant font-medium">15 xal qazan</p></div>
                            </div>
                        </div>
                    </div>
                    <h1 className="mt-8 font-headline font-black text-4xl text-primary tracking-tight italic">Adventure Academy</h1>
                    <p className="mt-4 text-on-surface-variant text-lg">Öyrənmək heç vaxt bu qədər əyləncəli olmamışdı. Hazırsan?</p>
                </div>
                <div className="w-full md:w-1/2 max-w-md bg-surface-container-lowest rounded-xl p-8 md:p-12 pillow-shadow flex flex-col gap-8">
                    <div className="flex flex-col gap-2">
                        <h3 className="font-headline font-bold text-2xl">Salam, macəraçı!</h3>
                        <p className="text-on-surface-variant">Hesabına daxil ol və öyrənməyə davam et.</p>
                    </div>
                    <form className="flex flex-col gap-6" onSubmit={(e) => { e.preventDefault(); navigate('/dashboard'); }}>
                        <div className="flex flex-col gap-2">
                            <label className="font-headline font-bold text-sm text-on-surface-variant px-1">Macəraçı adı</label>
                            <input className="w-full bg-surface-container-low border-none rounded-lg py-4 px-4 focus:ring-4 focus:ring-primary-container/20 transition-all font-medium" placeholder="Məs: Kərim" type="text" defaultValue="CəsurAslan" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="font-headline font-bold text-sm text-on-surface-variant px-1">Şifrə</label>
                            <input className="w-full bg-surface-container-low border-none rounded-lg py-4 px-4 focus:ring-4 focus:ring-primary-container/20 transition-all font-medium" placeholder="••••••••" type="password" defaultValue="password" />
                        </div>
                        <NavLink
                            to="/" > <button className="w-full bg-primary text-on-primary font-headline font-extrabold text-lg py-4 rounded-xl shadow-lg hover:brightness-110 active:scale-[0.98] mt-2 flex items-center justify-center gap-2" type="submit">
                                Giriş et <span className="material-symbols-outlined">rocket_launch</span>
                            </button></NavLink>
                    </form>
                    <div className="h-px w-full bg-surface-container-high"></div>
                    <NavLink
                        to="/register" ><div className="flex flex-col items-center gap-4">
                            <p className="text-on-surface-variant text-sm">Hələ hesabın yoxdur?</p>
                            <button onClick={() => navigate('/register')} className="w-full bg-secondary-container text-on-secondary-container font-headline font-bold text-base py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-secondary-fixed-dim transition-all">
                                Qeydiyyatdan keç <span className="material-symbols-outlined">person_add</span>
                            </button>
                        </div></NavLink>
                </div>
            </div>
        </main>
    );
}

export default Login