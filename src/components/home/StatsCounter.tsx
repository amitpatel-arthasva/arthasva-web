import { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";

const StatsCounter = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const stats = [
    { end: 500, suffix: "+", label: "Projects Delivered", duration: 2000 },
    { end: 200, suffix: "+", label: "Happy Clients", duration: 2000 },
    { end: 50, suffix: "+", label: "Team Members", duration: 2000 },
    { end: 15, suffix: "+", label: "Countries Served", duration: 2000 },
    { end: 99.9, suffix: "%", label: "Uptime Guarantee", duration: 2000 },
    { end: 5, suffix: "B+", label: "Assets Managed", prefix: "$", duration: 2000 },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const Counter = ({ end, duration, suffix = "", prefix = "" }: { end: number; duration: number; suffix?: string; prefix?: string }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (!isVisible) return;

      let startTime: number;
      const startValue = 0;

      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);

        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const currentCount = startValue + (end - startValue) * easeOutQuart;

        setCount(currentCount);

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }, [isVisible, end, duration]);

    return (
      <span>
        {prefix}
        {count.toFixed(suffix === "%" ? 1 : 0)}
        {suffix}
      </span>
    );
  };

  return (
    <section ref={sectionRef} className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Trusted by <span className="gradient-text">Industry Leaders</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our numbers speak for our commitment to excellence
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="glass-effect hover-glow animate-scale-in text-center"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                  {isVisible && (
                    <Counter
                      end={stat.end}
                      duration={stat.duration}
                      suffix={stat.suffix}
                      prefix={stat.prefix}
                    />
                  )}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;