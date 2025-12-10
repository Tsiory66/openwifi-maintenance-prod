import { useReveal } from "@/hooks/useReveal";

const HowItWorksSection = () => {
  const { ref, isVisible } = useReveal(0.1);
  
  const steps = [
    {
      number: "01",
      title: "Branchez",
      description: "Configurez votre routeur MikroTik, TP-Link ou OpenWrt — déjà compatibles.",
    },
    {
      number: "02",
      title: "Vendez",
      description: "Vos clients achètent un ticket WiFi en 3 clics via Mobile Money.",
    },
    {
      number: "03",
      title: "Encaissez",
      description: "L'argent arrive instantanément ",
    },
  ];

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="section-spacing border-y border-border/50">
      <div className="container-narrow">
        <div className="flex items-center justify-center gap-4 mb-20 sm:mb-28">
          <div 
            className={`h-px bg-foreground/20 transition-all duration-1000 ${
              isVisible ? 'w-12' : 'w-0'
            }`}
          />
          <h2 
            className={`text-small text-muted-foreground transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Comment ça marche
          </h2>
          <div 
            className={`h-px bg-foreground/20 transition-all duration-1000 ${
              isVisible ? 'w-12' : 'w-0'
            }`}
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div 
              key={step.number} 
              className={`feature-item transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${300 + index * 150}ms` }}
            >
              <div className="number-display">
                {step.number}
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                {step.title}
              </h3>
              <p className="text-body text-muted-foreground mt-4 max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
