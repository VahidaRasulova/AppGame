import { NavLink } from "react-router-dom";

function TopNav() {
  return (
    <nav className="fixed top-10 left-0 w-[100px] h-full  z-10 flex flex-col  justify-around items-center px-4 pb-10 pt-10 bg-white dark:bg-slate-900 shadow-[0px_-8px_24px_rgba(45,47,47,0.08)] rounded-r-[2rem]">

      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive
            ? "flex flex-col items-center justify-center bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-100 rounded-[2rem] px-6 py-2 scale-110"
            : "flex flex-col items-center justify-center text-slate-400 px-6 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-all"
        }
      >
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
          home
        </span>
        <span className="text-xs font-bold">Home</span>
      </NavLink>
      <NavLink
        to="/games"
        className={({ isActive }) =>
          isActive
            ? "flex flex-col items-center justify-center bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-100 rounded-[2rem] px-6 py-2 scale-110"
            : "flex flex-col items-center justify-center text-slate-400 px-6 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-all"
        }
      >
        <span className="material-symbols-outlined">sports_esports</span>
        <span className="text-xs font-bold">Games</span>
      </NavLink>

      <NavLink
        to="/shop"
        className={({ isActive }) =>
          isActive
            ? "flex flex-col items-center justify-center bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-100 rounded-[2rem] px-6 py-2 scale-110"
            : "flex flex-col items-center justify-center text-slate-400 px-6 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-all"
        }
      >
        <span className="material-symbols-outlined">shopping_bag</span>
        <span className="text-xs font-bold">Shop</span>
      </NavLink>

      <NavLink
        to="/parentpanel"
        className={({ isActive }) =>
          isActive
            ? "flex flex-col items-center justify-center bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-100 rounded-[2rem] px-6 py-2 scale-110"
            : "flex flex-col items-center justify-center text-slate-400 px-6 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-all"
        }
      >
        <span className="material-symbols-outlined">face</span>
        <span className="text-xs font-bold">Profile</span>
      </NavLink>

    </nav>
  );
}

export default TopNav;