import { useReveal } from "@/hooks/useReveal";
import { useEffect, useState } from "react";

const StatsSection = () => {
  const { ref, isVisible } = useReveal(0.3);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isVisible) {
      const target = 50;
      const duration = 5000;
      const steps = 60;
      const increment = target / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isVisible]);

  const cities = ["Antananarivo", "Toamasina", "Fianarantsoa", "Mahajanga", "Toliara", "Antsirabe"];

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="section-spacing border-y border-border/50">
      <div className="container-narrow text-center">
        <div 
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="text-[clamp(4rem,12vw,10rem)] font-black leading-none pulse-number">
            {count}+
          </div>
          <p className="text-subtitle text-muted-foreground mt-6">
            propriétaires et revendeurs
            <br />
            déjà pré-inscrits
          </p>
        </div>

        <div 
          className={`flex flex-wrap justify-center gap-x-6 gap-y-2 mt-12 transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {cities.map((city, index) => (
            <span 
              key={city} 
              className="text-small text-muted-foreground/60 hover:text-foreground transition-colors duration-300"
              style={{ transitionDelay: `${600 + index * 100}ms` }}
            >
              {city}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
