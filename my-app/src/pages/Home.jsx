
import Header from "../components/Header";
import Dashboard from "../components/Dashboard";
import TopNav from "../components/TopNav";

function Home() {
  return (
      <div className="bg-surface min-h-screen">
      <Header />
      <Dashboard />
      <TopNav />
    </div>
  )
}

export default Home