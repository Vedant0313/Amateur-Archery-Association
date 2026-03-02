import Navbar from "@/components/Navbar";
import ScrollArcheryOverlay from "@/components/ScrollArcheryOverlay";
import HeroSection from "@/components/HeroSection";
import ProgramsSection from "@/components/ProgramsSection";
import CoachHeroSection from "@/components/CoachHeroSection";
import GallerySection from "@/components/GallerySection";
import FacilitiesSection from "@/components/FacilitiesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="bg-background">
      <ScrollArcheryOverlay />
      <Navbar />
      <HeroSection />
      <CoachHeroSection />
      <ProgramsSection />
      <GallerySection />
      <FacilitiesSection />
      <ContactSection />
      <Footer />
    </main>
  );
};

export default Index;
