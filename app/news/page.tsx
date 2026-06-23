import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NewsHero from "@/components/news/NewsHero";

export default function NewsPage() {
  return (
    <main className="flex min-h-screen flex-col bg-black text-white">
      <Navbar />

      <div className="flex-1">
        <NewsHero />
      </div>

      <Footer />
    </main>
  );
}