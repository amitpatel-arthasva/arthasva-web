const TechnologiesMarquee = () => {
  const technologies = [
    "React", "Node.js", "TypeScript", "Python", "AWS", "Azure",
    "Docker", "Kubernetes", "PostgreSQL", "MongoDB", "Redis",
    "TensorFlow", "GraphQL", "Microservices", "CI/CD", "Blockchain"
  ];

  return (
    <section className="py-12 bg-muted/30 border-y border-border overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <h3 className="text-center text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Technologies We Master
        </h3>
      </div>
      
      <div className="relative">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...technologies, ...technologies].map((tech, index) => (
            <div
              key={index}
              className="mx-8 px-6 py-3 glass-effect rounded-lg hover-glow inline-block"
            >
              <span className="text-lg font-medium gradient-text">{tech}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default TechnologiesMarquee;