import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedGame from "@/components/FeaturedGame";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <Navbar />
      <Hero />
      <FeaturedGame />
    </main>
  );
}