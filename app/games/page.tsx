import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GamesHero from "@/components/games/GamesHero";

export default function GamesPage() {
  return (
    <main className="flex min-h-screen flex-col bg-black text-white">
      <Navbar />

      <div className="flex-1">
        <GamesHero />
      </div>

      <Footer />
    </main>
  );
}