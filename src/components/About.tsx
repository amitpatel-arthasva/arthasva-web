import { Award, Clock, Shield, Users } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-grade security protocols ensuring your data is always protected with the highest industry standards.",
    },
    {
      icon: Clock,
      title: "Rapid Delivery",
      description: "Agile development methodology enabling faster time-to-market without compromising quality.",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Seasoned professionals with decades of combined experience across diverse technology stacks.",
    },
    {
      icon: Award,
      title: "Quality Assured",
      description: "Rigorous testing and quality assurance processes delivering bug-free, production-ready solutions.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Arthasva?
              </span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              We're not just developers – we're your technology partners committed to your success. 
              With a proven track record across multiple industries, we bring deep expertise and 
              innovative solutions to every project.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              From startups to enterprises, we've helped businesses transform their digital presence 
              and achieve measurable results. Our client-first approach ensures that your unique 
              needs are always at the forefront of everything we do.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="p-6 rounded-xl bg-gradient-to-br from-muted to-background border border-border hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-secondary flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
