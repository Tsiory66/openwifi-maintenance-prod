import { useReveal } from "@/hooks/useReveal";

const SubtitleSection = () => {
  const { ref, isVisible } = useReveal(0.2);

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="section-spacing">
      <div className="container-narrow text-center max-w-5xl">
        <p 
          className={`text-subtitle transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Transformez votre WiFi
          <br />
          en revenus automatiques.
        </p>
        
        <div 
          className={`w-px h-16 bg-foreground/20 mx-auto my-12 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0'
          }`}
          style={{ transformOrigin: 'top' }}
        />
        
        <p 
          className={`text-body text-muted-foreground max-w-3xl mx-auto transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Cybercafés, hôtels, restaurants, taxis-brousse, écoles, églises, salons de coiffure…
          <span className="block mt-4">
            Vos clients paient en <span className="text-foreground font-medium">MVola</span>, <span className="text-foreground font-medium">Orange Money</span> ou <span className="text-foreground font-medium">Airtel Money</span>
          </span>
          <span className="block mt-4 text-foreground font-medium">
            → l'argent tombe directement sur votre téléphone.
          </span>
        </p>
      </div>
    </section>
  );
};

export default SubtitleSection;
