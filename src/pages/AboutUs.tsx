import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Users, Target, Globe, Award, Heart, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const AboutUs = () => {
  const values = [
    {
      icon: Users,
      title: "Expert Team",
      description: "Experienced professionals delivering cutting-edge solutions",
    },
    {
      icon: Heart,
      title: "Client-Centric",
      description: "Your success is at the forefront of everything we do",
    },
    {
      icon: Target,
      title: "Collaborative Partnerships",
      description: "Working closely to understand your unique goals",
    },
    {
      icon: Zap,
      title: "Tailored Solutions",
      description: "Customized to your specific needs and challenges",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Serving clients worldwide with excellence",
    },
    {
      icon: Award,
      title: "Reliable Support",
      description: "Ongoing assistance throughout your digital journey",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-20 overflow-hidden bg-gradient-to-br from-background via-muted/30 to-background">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          </div>
          
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
                About <span className="gradient-text">Arthasva</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 animate-fade-in-up delay-200">
                Pushing the boundaries of digital possibilities
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="prose prose-invert prose-lg max-w-none mb-16 animate-fade-in">
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  With an expert team of experienced professionals, we deliver cutting-edge solutions 
                  that push the boundaries of digital possibilities. Our client-centric approach ensures 
                  that your success is at the forefront of everything we do.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  We believe in collaborative partnerships, working closely with you to understand your 
                  unique goals and challenges. From tailored solutions customized to your specific needs 
                  to our global reach serving clients worldwide, we are committed to delivering exceptional results.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  With Arthasva, you can rely on our reliable support and ongoing assistance as we journey 
                  together towards your digital success.
                </p>
              </div>

              {/* Values Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {values.map((value, index) => {
                  const Icon = value.icon;
                  return (
                    <Card
                      key={index}
                      className="group hover-glow glass-effect animate-scale-in"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <CardContent className="p-6">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                        <p className="text-muted-foreground">{value.description}</p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Our <span className="gradient-text">Journey</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Building innovative solutions and lasting relationships since day one
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[
                { value: "500+", label: "Projects Delivered" },
                { value: "200+", label: "Happy Clients" },
                { value: "50+", label: "Team Members" },
                { value: "15+", label: "Countries Served" },
              ].map((stat, index) => (
                <div key={index} className="text-center animate-scale-in" style={{ animationDelay: `${index * 0.15}s` }}>
                  <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AboutUs;