import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CareersHero from "@/components/careers/CareersHero";

export default function CareersPage() {
  return (
    <main className="flex min-h-screen flex-col bg-black text-white">
      <Navbar />

      <div className="flex-1">
        <CareersHero />
      </div>

      <Footer />
    </main>
  );
}