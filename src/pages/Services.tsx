import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Code, DollarSign, Package, ShoppingCart, Smartphone, Database, Cloud, Lock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Services = () => {
  const services = [
    {
      icon: DollarSign,
      title: "Financial Services",
      slug: "financial-services",
      description: "Secure, scalable fintech solutions including payment gateways, trading platforms, and banking applications with advanced security protocols.",
      features: ["Payment Processing", "Trading Platforms", "Banking Solutions", "Risk Management", "Blockchain Integration", "Compliance Systems"],
    },
    {
      icon: Package,
      title: "Logistics Solutions",
      slug: "logistics-solutions",
      description: "Optimize supply chain operations with real-time tracking, route optimization, and warehouse management systems.",
      features: ["Fleet Management", "Route Optimization", "Warehouse Systems", "Real-time Tracking", "Inventory Control", "Analytics Dashboard"],
    },
    {
      icon: ShoppingCart,
      title: "E-commerce Platforms",
      slug: "ecommerce-platforms",
      description: "Build powerful online stores with seamless checkout experiences, inventory management, and multi-channel integration.",
      features: ["Custom Storefronts", "Payment Integration", "Inventory Management", "Analytics Dashboard", "Mobile Commerce", "Marketing Tools"],
    },
    {
      icon: Smartphone,
      title: "App Development",
      slug: "app-development",
      description: "Native and cross-platform mobile applications that deliver exceptional user experiences on iOS and Android.",
      features: ["iOS Development", "Android Development", "Cross-platform", "UI/UX Design", "App Store Optimization", "Maintenance & Support"],
    },
    {
      icon: Code,
      title: "Web Development",
      slug: "web-development",
      description: "Modern, responsive web applications built with cutting-edge technologies for optimal performance and scalability.",
      features: ["Frontend Development", "Backend Systems", "Cloud Architecture", "API Development", "Progressive Web Apps", "Performance Optimization"],
    },
    {
      icon: Database,
      title: "Data Analytics",
      slug: "data-analytics",
      description: "Transform your data into actionable insights with advanced analytics, visualization, and business intelligence solutions.",
      features: ["Data Visualization", "Business Intelligence", "Predictive Analytics", "Big Data Processing", "Machine Learning", "Custom Dashboards"],
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      slug: "cloud-solutions",
      description: "Scalable cloud infrastructure, migration services, and cloud-native application development for modern businesses.",
      features: ["Cloud Migration", "Infrastructure Setup", "DevOps Solutions", "Cost Optimization", "Monitoring & Security", "Multi-cloud Strategy"],
    },
    {
      icon: Lock,
      title: "Cybersecurity",
      slug: "cybersecurity",
      description: "Comprehensive security solutions to protect your digital assets, ensure compliance, and maintain business continuity.",
      features: ["Security Audits", "Penetration Testing", "Compliance Management", "Threat Detection", "Incident Response", "Security Training"],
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
                Our <span className="gradient-text">Services</span>
              </h1>
              <p className="text-xl text-muted-foreground animate-fade-in-up delay-200">
                Comprehensive technology solutions tailored to your industry needs
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <Card
                    key={index}
                    className="group hover-glow glass-effect animate-scale-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardHeader>
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                      <CardDescription className="text-base">{service.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 mb-4">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 rounded-full bg-accent mr-2"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <Link to={`/services/${service.slug}`}>
                        <Button variant="outline" className="w-full group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                          Learn More
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Services;