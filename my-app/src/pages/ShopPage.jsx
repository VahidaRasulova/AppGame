import AvatarCard from "../components/AvatarCard";
import ProgressCard from "../components/ProgressCard";
import ItemsGrid from "../components/ItemsGrid";
import TopNav from "../components/TopNav";
import Header from "../components/Header";
export default function ClosetPage() {
  return (
    <>
    <Header />
    <TopNav />
      <main className="container mx-auto px-4 pt-28 max-w-7xl mb-20 mt-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* LEFT */}
          <div className="lg:col-span-5 space-y-8">
            <AvatarCard />
            <ProgressCard />
          </div>

          {/* RIGHT */}
          <div className="lg:col-span-7">
            <ItemsGrid />
        
          </div>

        </div>
      </main>

      
    </>
  );
}