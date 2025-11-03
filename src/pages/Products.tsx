import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { TrendingUp, Truck, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const Products = () => {
  const products = [
    {
      icon: TrendingUp,
      name: "Nivesh 360",
      slug: "nivesh-360",
      tagline: "Complete Investment Management Platform",
      description: "A comprehensive investment management solution that empowers investors and advisors with real-time analytics, portfolio tracking, and intelligent insights.",
      features: [
        "Real-time Portfolio Tracking",
        "Advanced Analytics & Reporting",
        "Risk Assessment Tools",
        "Multi-asset Class Support",
        "AI-powered Investment Insights",
        "Compliance & Regulatory Support",
      ],
      stats: {
        users: "10,000+",
        transactions: "$5B+",
        uptime: "99.9%",
      },
      badge: "Popular",
    },
    {
      icon: Truck,
      name: "MoveSure",
      slug: "movesure",
      tagline: "Smart Logistics & Fleet Management",
      description: "Revolutionary logistics platform that streamlines supply chain operations with real-time tracking, route optimization, and predictive analytics.",
      features: [
        "Real-time Fleet Tracking",
        "AI Route Optimization",
        "Predictive Maintenance",
        "Automated Dispatch System",
        "Customer Portal",
        "Analytics & Insights Dashboard",
      ],
      stats: {
        vehicles: "5,000+",
        deliveries: "1M+",
        efficiency: "+35%",
      },
      badge: "Featured",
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
                Our <span className="gradient-text">Products</span>
              </h1>
              <p className="text-xl text-muted-foreground animate-fade-in-up delay-200">
                Powerful platforms built to transform your business operations
              </p>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-16">
              {products.map((product, index) => {
                const Icon = product.icon;
                const isEven = index % 2 === 0;
                
                return (
                  <div
                    key={index}
                    className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                      !isEven ? "lg:flex-row-reverse" : ""
                    }`}
                  >
                    <div className={`${!isEven ? "lg:order-2" : ""} animate-slide-in-left delay-${index * 200}`}>
                      <Card className="glass-effect hover-glow h-full">
                        <CardHeader>
                          <div className="flex items-start justify-between mb-4">
                            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                              <Icon className="h-8 w-8 text-white" />
                            </div>
                            <Badge variant="secondary" className="bg-accent/20 text-accent">
                              {product.badge}
                            </Badge>
                          </div>
                          <CardTitle className="text-3xl mb-2">{product.name}</CardTitle>
                          <p className="text-accent font-medium mb-4">{product.tagline}</p>
                          <CardDescription className="text-base">
                            {product.description}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            <div>
                              <h4 className="font-semibold mb-3">Key Features:</h4>
                              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                {product.features.map((feature, idx) => (
                                  <li key={idx} className="flex items-center text-sm text-muted-foreground">
                                    <div className="w-1.5 h-1.5 rounded-full bg-accent mr-2"></div>
                                    {feature}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            
                            <Link to={`/products/${product.slug}`}>
                              <Button className="w-full bg-gradient-to-r from-accent to-secondary hover:opacity-90 transition-opacity">
                                Learn More
                                <ArrowRight className="ml-2 h-4 w-4" />
                              </Button>
                            </Link>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <div className={`${!isEven ? "lg:order-1" : ""} animate-slide-in-right delay-${index * 200}`}>
                      <div className="grid grid-cols-3 gap-6">
                        {Object.entries(product.stats).map(([key, value], idx) => (
                          <Card key={idx} className="glass-effect text-center hover-glow">
                            <CardContent className="p-6">
                              <div className="text-3xl font-bold gradient-text mb-2">
                                {value}
                              </div>
                              <div className="text-sm text-muted-foreground capitalize">
                                {key.replace(/([A-Z])/g, " $1").trim()}
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                      
                      <Card className="glass-effect mt-6 hover-glow">
                        <CardContent className="p-6">
                          <h4 className="font-semibold mb-3">Perfect for:</h4>
                          <p className="text-muted-foreground">
                            {product.name === "Nivesh 360"
                              ? "Financial advisors, wealth managers, investment firms, and individual investors looking to streamline their portfolio management and gain deeper insights into market trends."
                              : "Logistics companies, delivery services, fleet operators, and supply chain managers seeking to optimize operations and improve customer satisfaction."}
                          </p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-accent/10 via-secondary/10 to-accent/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-4">
              Ready to transform your business?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Get in touch with our team to learn how our products can help you achieve your goals
            </p>
            <Link to="/schedule">
              <Button size="lg" className="bg-gradient-to-r from-accent to-secondary hover:opacity-90 transition-opacity">
                Schedule a Demo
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

export default Products;