import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const TestimonialsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, FinTech Solutions",
      company: "Global Bank",
      content: "Arthasva transformed our legacy banking system into a modern, scalable platform. The team's expertise in financial services is unmatched. We saw a 300% increase in transaction speed!",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "CTO, LogiTech Corp",
      company: "National Logistics",
      content: "MoveSure has revolutionized our fleet management. The AI-powered route optimization alone saved us millions. Their support team is incredibly responsive and knowledgeable.",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "VP Operations, RetailPro",
      company: "Multi-Brand Retail",
      content: "The e-commerce platform they built for us exceeded all expectations. Our online sales increased by 250% in the first quarter. The ROI has been phenomenal!",
      rating: 5,
    },
    {
      name: "David Kumar",
      role: "Founder, InvestWise",
      company: "Wealth Management",
      content: "Nivesh 360 is a game-changer. Our clients love the intuitive interface and real-time analytics. The platform handles billions in assets without breaking a sweat.",
      rating: 5,
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/30 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Don't just take our word for it - hear from businesses we've transformed
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <Quote className="absolute top-0 left-0 h-16 w-16 text-accent/20 -mt-4 -ml-4 z-0" />
          
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className={`glass-effect transition-all duration-500 ${
                index === currentIndex
                  ? "opacity-100 scale-100 relative z-10"
                  : "opacity-0 scale-95 absolute inset-0"
              }`}
            >
              <CardContent className="p-8 md:p-12">
                <div className="flex gap-1 mb-6 justify-center">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                
                <p className="text-lg md:text-xl text-center mb-8 leading-relaxed">
                  "{testimonial.content}"
                </p>
                
                <div className="text-center">
                  <p className="font-semibold text-lg gradient-text">{testimonial.name}</p>
                  <p className="text-muted-foreground">{testimonial.role}</p>
                  <p className="text-sm text-muted-foreground mt-1">{testimonial.company}</p>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Indicators */}
          <div className="flex gap-2 justify-center mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-8 bg-gradient-to-r from-accent to-secondary"
                    : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;