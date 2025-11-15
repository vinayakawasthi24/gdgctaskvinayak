import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import RecentEvents from "@/components/RecentEvents";
import HighlightsSection from "@/components/HighlightsSection";
import WhyJoinSection from "@/components/WhyJoinSection";
import RegistrationSection from "@/components/RegistrationSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <RecentEvents />
      <HighlightsSection />
      <WhyJoinSection />
      <RegistrationSection />
      <Footer />
    </div>
  );
};

export default Index;
