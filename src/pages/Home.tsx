import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import HeroCarousel from "@/components/home/HeroCarousel";
import FeatureShowcase from "@/components/home/FeatureShowcase";
import StatsCounter from "@/components/home/StatsCounter";
import TechnologiesMarquee from "@/components/home/TechnologiesMarquee";
import TestimonialsCarousel from "@/components/home/TestimonialsCarousel";
import CTASection from "@/components/home/CTASection";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroCarousel />
        <TechnologiesMarquee />
        <FeatureShowcase />
        <StatsCounter />
        <TestimonialsCarousel />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Home;