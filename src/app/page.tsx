import AudioToggle from "@/components/AudioToggle";
import BotanicalCanvas from "@/components/BotanicalCanvas";
import CursorSparkleCanvas from "@/components/CursorSparkleCanvas";
import EnvelopeIntro from "@/components/envelope/EnvelopeIntro";
import HeroSection from "@/components/HeroSection";
import HostsSection from "@/components/HostsSection";
import CountdownSection from "@/components/CountdownSection";
import DaySection from "@/components/DaySection";
import VenueSection from "@/components/VenueSection";
import FooterSection from "@/components/FooterSection";

export default function Home() {
  return (
    <main className="relative min-h-screen paper-canvas text-[#26221D] overflow-x-hidden selection:bg-[#C5A059]/20 selection:text-[#132E22]">
      {/* Envelope opening screen: must remain the first child of <main>, handing over seamlessly */}
      <EnvelopeIntro />

      {/* Ambient floating floral petals that activate once the invitation opens */}
      <BotanicalCanvas
        density="ambient"
        seed={20270116}
        waitForOpen
        className="fixed left-0 top-0 w-full h-[100lvh] z-0 opacity-80"
      />

      {/* Interactive shooting-star cursor tail & 360° click glitter blasts */}
      <CursorSparkleCanvas />

      {/* Floating Audio Ambient Player */}
      <AudioToggle />

      {/* Main Invitation Sections */}
      <div className="relative z-20">
        {/* Hero Section (Grand entrance, opening verse, couple names, date & venue) */}
        <HeroSection />

        {/* Parents & Hosts Section */}
        <HostsSection />

        {/* Countdown Section (live ticking countdown to Midnight Jan 16, 2027) */}
        <CountdownSection />

        {/* Our Day Section (scroll-driven botanical timeline of the schedule) */}
        <DaySection />

        {/* Venue Section (Google Maps linking, address copy) */}
        <VenueSection />

        {/* Footer Section */}
        <FooterSection />
      </div>
    </main>
  );
}
