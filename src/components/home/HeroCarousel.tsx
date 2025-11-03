import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Code, Rocket, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      icon: Sparkles,
      title: "Transform Your Business Digitally",
      subtitle: "Innovative Tech Solutions for Modern Business",
      description: "Cutting-edge technology solutions across financial services, logistics, e-commerce, and custom development",
      cta: "Start Your Project",
      link: "/schedule",
    },
    {
      icon: TrendingUp,
      title: "Nivesh 360 - Investment Platform",
      subtitle: "Complete Investment Management Solution",
      description: "Manage $5B+ in assets with AI-powered insights, real-time analytics, and comprehensive portfolio tracking",
      cta: "Explore Nivesh 360",
      link: "/products/nivesh-360",
    },
    {
      icon: Rocket,
      title: "MoveSure - Smart Logistics",
      subtitle: "Revolutionary Fleet Management",
      description: "Optimize your supply chain with real-time tracking, AI route optimization, and predictive analytics",
      cta: "Discover MoveSure",
      link: "/products/movesure",
    },
    {
      icon: Code,
      title: "Custom Development Excellence",
      subtitle: "Built Exactly For Your Needs",
      description: "From fintech to e-commerce, we build scalable solutions that drive growth and innovation",
      cta: "View Services",
      link: "/services",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const currentSlideData = slides[currentSlide];
  const Icon = currentSlideData.icon;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-muted">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl animate-float"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Icon */}
          <div
            key={`icon-${currentSlide}`}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-accent to-secondary mb-6 animate-scale-in animate-pulse-glow"
          >
            <Icon className="h-10 w-10 text-white" />
          </div>

          {/* Subtitle Badge */}
          <div
            key={`badge-${currentSlide}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect text-accent mb-6 animate-fade-in"
          >
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">{currentSlideData.subtitle}</span>
          </div>

          {/* Title */}
          <h1
            key={`title-${currentSlide}`}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in-up"
          >
            {currentSlideData.title.split(" ").map((word, idx) => {
              const shouldGradient = ["Digital", "360", "MoveSure", "Excellence"].some(w => word.includes(w));
              return shouldGradient ? (
                <span key={idx} className="gradient-text text-shadow">{word} </span>
              ) : (
                <span key={idx}>{word} </span>
              );
            })}
          </h1>

          {/* Description */}
          <p
            key={`desc-${currentSlide}`}
            className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-fade-in-up delay-200"
          >
            {currentSlideData.description}
          </p>

          {/* CTA */}
          <div
            key={`cta-${currentSlide}`}
            className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-300"
          >
            <Link to={currentSlideData.link}>
              <Button
                size="lg"
                className="bg-gradient-to-r from-accent to-secondary hover:opacity-90 transition-opacity text-lg px-8 shadow-lg hover:shadow-xl hover-glow"
              >
                {currentSlideData.cta}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/case-studies">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 border-2 hover:bg-muted glass-effect"
              >
                View Case Studies
              </Button>
            </Link>
          </div>

          {/* Carousel Indicators */}
          <div className="flex gap-2 justify-center mt-12 animate-fade-in delay-500">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? "w-8 bg-gradient-to-r from-accent to-secondary"
                    : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-fade-in delay-1000">
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-sm">Scroll to explore</span>
          <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-accent rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;