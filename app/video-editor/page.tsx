import NavbarVideo from "@/components/video/NavbarVideo";
import HeroVideo from "@/components/video/HeroVideo";
import Templates from "@/components/video/Templates";
import Interactive from "@/components/video/Interactive";
import StockMedia from "@/components/video/StockMedia";
import Trusted from "@/components/video/Trusted";
import VideoTestimonials from "@/components/video/VideoTestimonials";
import VideoCTA from "@/components/video/VideoCTA";
import FooterVideo from "@/components/video/FooterVideo";
import BackButton from "@/components/video/BackButton";

export default function VideoEditorPage() {
  return (
    <main className="bg-white">
      <NavbarVideo />
      <HeroVideo />
      <Templates />
      <Interactive />
      <StockMedia />
      <Trusted />
      <VideoTestimonials />
      <VideoCTA />
      <FooterVideo />

      <BackButton />
    </main>
  );
}