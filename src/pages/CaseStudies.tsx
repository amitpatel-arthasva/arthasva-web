import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Building2, TrendingUp, Package, ShoppingBag, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const CaseStudies = () => {
  const caseStudies = [
    {
      icon: Building2,
      title: "Digital Banking Transformation",
      client: "Global Financial Institution",
      industry: "Financial Services",
      description: "Modernized legacy banking systems with a cloud-native platform, enabling real-time transactions and enhanced customer experiences.",
      challenge: "Outdated infrastructure limiting growth and customer satisfaction",
      solution: "Built a scalable microservices architecture with AI-powered fraud detection and seamless mobile integration",
      results: [
        "300% increase in transaction speed",
        "95% customer satisfaction rate",
        "60% reduction in operational costs",
        "Zero downtime migration",
      ],
      metrics: {
        timeline: "8 months",
        team: "15 experts",
        impact: "$50M+ saved",
      },
    },
    {
      icon: Package,
      title: "Smart Supply Chain Revolution",
      client: "National Logistics Provider",
      industry: "Logistics",
      description: "Implemented AI-driven logistics platform with real-time tracking and predictive analytics for 5,000+ vehicles.",
      challenge: "Inefficient route planning and lack of real-time visibility",
      solution: "Developed MoveSure platform with IoT integration, machine learning algorithms, and customer portal",
      results: [
        "35% improvement in delivery efficiency",
        "50% reduction in fuel costs",
        "1M+ successful deliveries",
        "Real-time tracking for all shipments",
      ],
      metrics: {
        timeline: "6 months",
        team: "12 experts",
        impact: "35% efficiency",
      },
    },
    {
      icon: TrendingUp,
      title: "Investment Platform Scaling",
      client: "Leading Wealth Management Firm",
      industry: "FinTech",
      description: "Launched Nivesh 360 platform handling $5B+ in assets with advanced analytics and compliance features.",
      challenge: "Manual processes limiting scalability and regulatory compliance",
      solution: "Created comprehensive investment management platform with AI insights and automated compliance",
      results: [
        "10,000+ active users",
        "$5B+ in managed assets",
        "99.9% platform uptime",
        "100% regulatory compliance",
      ],
      metrics: {
        timeline: "10 months",
        team: "20 experts",
        impact: "$5B+ assets",
      },
    },
    {
      icon: ShoppingBag,
      title: "E-commerce Platform Launch",
      client: "Multi-Brand Retail Chain",
      industry: "E-commerce",
      description: "Built omnichannel e-commerce platform with inventory sync, personalized recommendations, and seamless checkout.",
      challenge: "Fragmented systems and poor online customer experience",
      solution: "Unified commerce platform with AI-powered personalization and real-time inventory management",
      results: [
        "250% increase in online sales",
        "90% customer retention rate",
        "40% boost in average order value",
        "Seamless omnichannel experience",
      ],
      metrics: {
        timeline: "7 months",
        team: "18 experts",
        impact: "250% sales up",
      },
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
                <span className="gradient-text">Case Studies</span>
              </h1>
              <p className="text-xl text-muted-foreground animate-fade-in-up delay-200">
                Real results from real partnerships. See how we've helped businesses transform digitally.
              </p>
            </div>
          </div>
        </section>

        {/* Case Studies Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-12">
              {caseStudies.map((study, index) => {
                const Icon = study.icon;
                
                return (
                  <Card
                    key={index}
                    className="glass-effect hover-glow overflow-hidden animate-scale-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div className="lg:col-span-2">
                        <CardHeader>
                          <div className="flex items-start gap-4 mb-4">
                            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center flex-shrink-0">
                              <Icon className="h-7 w-7 text-white" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge variant="secondary" className="bg-accent/20 text-accent">
                                  {study.industry}
                                </Badge>
                              </div>
                              <CardTitle className="text-2xl mb-2">{study.title}</CardTitle>
                              <p className="text-muted-foreground text-sm">{study.client}</p>
                            </div>
                          </div>
                          <CardDescription className="text-base">
                            {study.description}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            <div>
                              <h4 className="font-semibold text-sm text-accent mb-2">THE CHALLENGE</h4>
                              <p className="text-muted-foreground">{study.challenge}</p>
                            </div>
                            <div>
                              <h4 className="font-semibold text-sm text-accent mb-2">OUR SOLUTION</h4>
                              <p className="text-muted-foreground">{study.solution}</p>
                            </div>
                            <div>
                              <h4 className="font-semibold text-sm text-accent mb-3">KEY RESULTS</h4>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                {study.results.map((result, idx) => (
                                  <div key={idx} className="flex items-center text-sm">
                                    <div className="w-1.5 h-1.5 rounded-full bg-accent mr-2"></div>
                                    <span>{result}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </div>

                      <div className="bg-muted/30 p-6 flex flex-col justify-between">
                        <div className="space-y-4">
                          <h4 className="font-semibold text-sm text-accent mb-4">PROJECT METRICS</h4>
                          {Object.entries(study.metrics).map(([key, value], idx) => (
                            <div key={idx} className="space-y-1">
                              <div className="text-2xl font-bold gradient-text">
                                {value}
                              </div>
                              <div className="text-xs text-muted-foreground uppercase tracking-wider">
                                {key}
                              </div>
                            </div>
                          ))}
                        </div>
                        <Link to="/schedule" className="mt-6">
                          <Button variant="outline" className="w-full group">
                            Start Your Project
                            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-accent/10 via-secondary/10 to-accent/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-4">
              Ready to write your success story?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help transform your business with innovative technology solutions
            </p>
            <Link to="/schedule">
              <Button size="lg" className="bg-gradient-to-r from-accent to-secondary hover:opacity-90 transition-opacity">
                Schedule a Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CaseStudies;