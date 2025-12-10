import { useReveal } from "@/hooks/useReveal";

const LaunchSection = () => {
  const { ref, isVisible } = useReveal(0.3);

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="section-spacing">
      <div className="container-narrow text-center">
        <div className="overflow-hidden">
          <p 
            className={`text-[clamp(2rem,6vw,4rem)] font-bold leading-[1.1] tracking-tight transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
            }`}
          >
            Lancement officiel
          </p>
        </div>
        <div className="overflow-hidden">
          <p 
            className={`text-[clamp(2rem,6vw,4rem)] font-bold leading-[1.1] tracking-tight text-muted-foreground transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] delay-150 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
            }`}
          >
            dans les prochaines semaines
          </p>
        </div>
      </div>
    </section>
  );
};

export default LaunchSection;
