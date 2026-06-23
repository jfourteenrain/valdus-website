import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BeLostDetail from "@/components/game-detail/BeLostDetail";

export default function BeLostPage() {
  return (
    <main className="flex min-h-screen flex-col bg-black text-white">
      <Navbar />

      <div className="flex-1">
        <BeLostDetail />
      </div>

      <Footer />
    </main>
  );
}