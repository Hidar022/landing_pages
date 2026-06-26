import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Premium from "@/components/Premium";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";
import NextPageButton from "@/components/NextPageButton";

export default function Home() {
  return (
    <main className="bg-white">
      <Navbar />
      <Hero />
      <Premium />
      <Features />
      <Testimonials />
      <Faq />
      <Cta />
      <Footer />

      <NextPageButton />
    </main>
  );
}