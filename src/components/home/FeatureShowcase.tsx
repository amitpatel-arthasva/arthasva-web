import { Shield, Zap, Users, Globe, Code, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const FeatureShowcase = () => {
  const features = [
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-grade security with end-to-end encryption and compliance",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized performance for seamless user experiences",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "50+ professionals with decades of combined experience",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Serving clients across 15+ countries worldwide",
    },
    {
      icon: Code,
      title: "Modern Stack",
      description: "Built with cutting-edge technologies and best practices",
    },
    {
      icon: Award,
      title: "Proven Results",
      description: "500+ successful projects delivered on time",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in-up">
            Why Choose <span className="gradient-text">Arthasva</span>
          </h2>
          <p className="text-lg text-muted-foreground animate-fade-in-up delay-200">
            We combine expertise, innovation, and dedication to deliver exceptional results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="group glass-effect hover-glow animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-accent transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeatureShowcase;