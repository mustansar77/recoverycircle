import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import CertificationSection from "@/components/CertificationSection";
import KarmaCoinsSection from "@/components/KarmaCoinsSection";
import StoreSection from "@/components/StoreSection";
import ReviewsSection from "@/components/ReviewsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <CertificationSection />
      <KarmaCoinsSection />
      <StoreSection />
      <ReviewsSection />
      <ContactSection />
      <Footer />
      <FloatingButtons />
    </main>
  );
}
