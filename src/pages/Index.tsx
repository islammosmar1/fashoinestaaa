import Navbar from "@/components/Navbar";
import AnnouncementBar from "@/components/AnnouncementBar";
import HeroSlider from "@/components/HeroSlider";
import Collections from "@/components/Collections";
import FeaturedSection from "@/components/FeaturedSection";
import BrandStory from "@/components/BrandStory";
import RentalHighlight from "@/components/RentalHighlight";
import TrustBadges from "@/components/TrustBadges";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />
      <main className="pt-16 md:pt-20">
        <HeroSlider />
        <TrustBadges />
        <FeaturedSection />
        <Collections />
        <BrandStory />
        <RentalHighlight />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
