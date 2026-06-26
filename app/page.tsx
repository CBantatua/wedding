import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { CountdownTimer } from "@/components/sections/CountdownTimer";
import { OurStoryTimeline } from "@/components/sections/OurStoryTimeline";
import { EventTimeline } from "@/components/sections/EventTimeline";
import { VenueCard } from "@/components/sections/VenueCard";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { EntourageGrid } from "@/components/sections/EntourageGrid";
import { DressCodeSection } from "@/components/sections/DressCodeSection";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { RSVPForm } from "@/components/sections/RSVPForm";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <CountdownTimer />
        <OurStoryTimeline />
        <EventTimeline />
        <VenueCard />
        <GalleryGrid />
        <EntourageGrid />
        <DressCodeSection />
        <FAQAccordion />
        <RSVPForm />
      </main>
      <Footer />
    </>
  );
}
