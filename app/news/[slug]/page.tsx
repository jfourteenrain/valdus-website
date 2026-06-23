import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NewsDetail from "@/components/news/NewsDetail";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <>
      <Navbar />
      <NewsDetail slug={slug} />
      <Footer />
    </>
  );
}