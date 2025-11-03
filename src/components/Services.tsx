import { Code, DollarSign, Package, ShoppingCart, Smartphone } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: DollarSign,
      title: "Financial Services",
      description: "Secure, scalable fintech solutions including payment gateways, trading platforms, and banking applications with advanced security protocols.",
      features: ["Payment Processing", "Trading Platforms", "Banking Solutions", "Risk Management"],
    },
    {
      icon: Package,
      title: "Logistics Solutions",
      description: "Optimize supply chain operations with real-time tracking, route optimization, and warehouse management systems.",
      features: ["Fleet Management", "Route Optimization", "Warehouse Systems", "Real-time Tracking"],
    },
    {
      icon: ShoppingCart,
      title: "E-commerce Platforms",
      description: "Build powerful online stores with seamless checkout experiences, inventory management, and multi-channel integration.",
      features: ["Custom Storefronts", "Payment Integration", "Inventory Management", "Analytics Dashboard"],
    },
    {
      icon: Smartphone,
      title: "App Development",
      description: "Native and cross-platform mobile applications that deliver exceptional user experiences on iOS and Android.",
      features: ["iOS Development", "Android Development", "Cross-platform", "UI/UX Design"],
    },
    {
      icon: Code,
      title: "Web Development",
      description: "Modern, responsive web applications built with cutting-edge technologies for optimal performance and scalability.",
      features: ["Frontend Development", "Backend Systems", "Cloud Architecture", "API Development"],
    },
  ];

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive technology solutions tailored to your industry needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-card border-border"
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
