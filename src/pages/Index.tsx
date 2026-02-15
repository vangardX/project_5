import EventNavbar from "@/components/EventNavbar";
import HeroSection from "@/components/HeroSection";
import CountdownSection from "@/components/CountdownSection";
import TimelineSection from "@/components/TimelineSection";
import VendorGallery from "@/components/VendorGallery";
import PhotoAlbum from "@/components/PhotoAlbum";
import RsvpSection from "@/components/RsvpSection";
import EventFooter from "@/components/EventFooter";

const Index = () => {
  return (
    <main className="min-h-screen">
      <EventNavbar />
      <HeroSection />
      <CountdownSection />
      <TimelineSection />
      <VendorGallery />
      <PhotoAlbum />
      <RsvpSection />
      <EventFooter />
    </main>
  );
};

export default Index;
