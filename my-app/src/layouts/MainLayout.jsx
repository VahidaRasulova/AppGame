import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header";
import TopNav from "../components/TopNav";

function MainLayout() {
  const location = useLocation();

  const hideLayout = location.pathname === "/login";

  return (
    <>
      {!hideLayout && <Header />}
      {!hideLayout && <TopNav />}

      <Outlet />
    </>
  );
}

export default MainLayout;