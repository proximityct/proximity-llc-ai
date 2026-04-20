import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Top3Section from "@/components/Top3Section";
import ServicesSection from "@/components/ServicesSection";
import ApproachSection from "@/components/ApproachSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import WhyUsSection from "@/components/WhyUsSection";
import PartnerSection from "@/components/PartnerSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <Top3Section />
      <ServicesSection />
      <ApproachSection />
      <HowItWorksSection />
      <WhyUsSection />
      <PartnerSection />
      <ContactSection />
      <Footer />
    </main>
  );
};

export default Index;


