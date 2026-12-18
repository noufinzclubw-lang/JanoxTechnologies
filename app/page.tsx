import Navbar from "@/components/Navbar";
import ScrollVideoExperience from "@/components/ScrollVideoExperience";
import ServicesSection from "@/components/ServicesSection";
import WorkWithUsSection from "@/components/WorkWithUsSection";
import AMCSection from "@/components/AMCSection";
import OfficeRelocationSection from "@/components/OfficeRelocationSection";
import CCTVSection from "@/components/CCTVSection";
import SectorsSection from "@/components/SectorsSection";
import ProcessSection from "@/components/ProcessSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Reveal from "@/components/Reveal";
import TechCursor from "@/components/TechCursor";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <ScrollVideoExperience />
        <ServicesSection />
        <WorkWithUsSection />
        <AMCSection />
        <OfficeRelocationSection />
        <CCTVSection />
        <SectorsSection />
        <ProcessSection />
        <FAQSection />
        <ContactSection />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppButton />
      <Reveal />
      <TechCursor />
    </>
  );
}
