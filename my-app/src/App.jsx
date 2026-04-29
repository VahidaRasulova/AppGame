import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ShopPage from "./pages/ShopPage";
import ParentPanel from "./pages/ParentPanel";
import Games from "./pages/Games";
import Login from "./pages/Login";

import MainLayout from "./layouts/MainLayout";
import RegisterPage from "./pages/RegisterPage";

function App() {
  return (
    <Routes>
      {/* Layout içi səhifələr */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/parentpanel" element={<ParentPanel />} />
        <Route path="/games" element={<Games />} />
      </Route>

      {/* Login ayrı */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<RegisterPage/>}/>
    </Routes>
  );
}

export default App;