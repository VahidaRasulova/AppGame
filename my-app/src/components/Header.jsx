import { NavLink } from "react-router-dom";

function Header() {
    return (
        <header className="fixed top-0 left-0 w-full z-50  bg-white dark:bg-slate-900/70 backdrop-blur-xl shadow-[0px_12px_32px_rgba(45,47,47,0.06)]">
            <div className="max-w-[1400px] mx-auto flex justify-between items-center px-6 py-4">
                <div className="flex items-center gap-4">
                    <span className="text-2xl font-black text-blue-600 dark:text-blue-400 italic font-headline">Adventure Academy</span>
                </div>
                <div className="flex items-center gap-4">
                    <div
                        className="hidden cursor-pointer md:flex items-center gap-2 bg-secondary-container px-4 py-2 rounded-full shadow-sm hover:scale-105 transition-transform duration-200">
                        <span className="material-symbols-outlined text-on-secondary-container"
                            style={{ fontVariationSettings: "'FILL' 1" }}>monetization_on</span>
                        <span className="font-headline font-bold text-on-secondary-container">1,250 Coins</span>
                    </div>

                    <div
                        className="hidden md:flex items-center gap-2 bg-primary-container cursor-pointer px-4 py-2 rounded-full shadow-sm hover:scale-105 transition-transform duration-200">
                        <span className="material-symbols-outlined text-on-primary-container"
                            style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="font-headline font-bold text-on-primary-container">Level 5</span>
                    </div>

                    <NavLink
                        to="/Login" > <button
                            className="cursor-pointer focus:outline-none material-symbols-outlined p-2 text-slate-500 hover:scale-105 transition-transform duration-200">settings</button>    </NavLink>
                <div className="w-12 h-12 rounded-lg bg-surface-container-high overflow-hidden shadow-md ring-2 ring-primary/20">
                    <img alt="Avatar" className="w-full h-full object-cover"
                        data-alt="3D cartoon avatar of a cheerful young boy wearing a blue heroic cape and a friendly smile, vibrant colors"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCuApdSQl0BiyBs7xO52FljXSid72rJsYyw_7jQjGselzW2q2u9FdIlGdrKJFCtoXwE6ZPjs8kih2nMT6dxDDxUi70od4gTEQjTN-ky6RjeChPnjruMVqTa8ej2O-KHoN3hwd5r__GJkt8Otkf0XcUiNbePJYgkQh2pdl4QDfgyl1Yf81XtB-Z_EfCuofS63MYg0t0Kxa9c-ZljdKFLBWAuZcBGv3JMSvk2XviJ3WN9dp5m2eKxTwz7isvMoyyj66C6BxX6D6F3-Br" />
                </div>
            </div>
        </div>
        </header >
    );
}

export default Header;