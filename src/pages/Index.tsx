import HeroSection from "@/components/HeroSection";
import SubtitleSection from "@/components/SubtitleSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import LaunchSection from "@/components/LaunchSection";
import EmailSignupSection from "@/components/EmailSignupSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import StatsSection from "@/components/StatsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <HeroSection />
      <SubtitleSection />
      <HowItWorksSection />
      <LaunchSection />
      <EmailSignupSection />
      
      <StatsSection />
      <Footer />
    </div>
  );
};

export default Index;
