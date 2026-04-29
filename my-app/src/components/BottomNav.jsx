import { Link } from "react-router-dom";
function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-4 pt-2 bg-white dark:bg-slate-900 shadow-[0px_-8px_24px_rgba(45,47,47,0.08)] rounded-t-[3rem]">

         <Link to="/">  <a className="cursor-pointer flex flex-col items-center justify-center bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-100 rounded-[2rem] px-6 py-2 mb-1 scale-110 transition-all duration-300 ease-out-back">
        <span
          className="material-symbols-outlined" data-icon="home"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          home
        </span>
        <span className="font-headline font-bold text-xs uppercase tracking-wider">Home</span>
      </a></Link>

      <a className="cursor-pointer flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 px-6 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-all">
        <span className="material-symbols-outlined">sports_esports</span>
        <span className="text-xs font-bold">Games</span>
      </a>

     <Link to="/shop"> <a className="cursor-pointer flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 px-6 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-all">
        <span className="material-symbols-outlined">shopping_bag</span>
        <span className="text-xs font-bold">Shop</span>
      </a></Link>

      <a className="cursor-pointer flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 px-6 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-all">
        <span className="material-symbols-outlined">face</span>
        <span className="text-xs font-bold">Profile</span>
      </a>

    </nav>
  );
}

export default BottomNav;