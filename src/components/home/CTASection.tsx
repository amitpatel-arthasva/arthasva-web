import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-secondary/20 to-primary/20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(0,184,217,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(0,204,255,0.1),transparent_50%)]"></div>
      </div>

      {/* Animated elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect text-accent mb-6 animate-fade-in">
            <MessageSquare className="h-4 w-4" />
            <span className="text-sm font-medium">Let's Build Something Amazing</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">
            Ready to Transform Your{" "}
            <span className="gradient-text text-shadow">Business?</span>
          </h2>

          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-fade-in-up delay-200">
            Join hundreds of successful businesses that have already transformed their operations with Arthasva.
            Schedule a consultation today and let's discuss your vision.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-300">
            <Link to="/schedule">
              <Button
                size="lg"
                className="bg-gradient-to-r from-accent to-secondary hover:opacity-90 transition-opacity text-lg px-8 shadow-lg hover:shadow-xl hover-glow group"
              >
                <Calendar className="mr-2 h-5 w-5" />
                Schedule a Meeting
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/case-studies">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 border-2 glass-effect hover:bg-muted"
              >
                View Success Stories
              </Button>
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 pt-8 border-t border-border/50 animate-fade-in delay-500">
            <p className="text-sm text-muted-foreground mb-4">Trusted by industry leaders worldwide</p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              {["500+ Projects", "200+ Clients", "15+ Countries", "99.9% Uptime"].map((stat, index) => (
                <div key={index} className="text-sm font-medium gradient-text">
                  {stat}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;