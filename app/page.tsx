import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import TrustedSection from "./components/TrustedSection";
import SolutionSection from "./components/SolutionSection";
import ProgramsSection from "./components/ProgramsSection";
import WhySection from "./components/WhySection";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <TrustedSection />
      <SolutionSection />
      <ProgramsSection />
      <WhySection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
