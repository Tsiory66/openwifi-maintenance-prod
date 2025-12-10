import { useReveal } from "@/hooks/useReveal";

const Footer = () => {
  const { ref, isVisible } = useReveal(0.5);

  return (
    <footer ref={ref as React.RefObject<HTMLElement>} className="py-16 sm:py-20 md:py-24">
      <div className="container-narrow">
        <div 
          className={`flex flex-col sm:flex-row items-center justify-between gap-8 transition-all duration-1000 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <a 
            href="mailto:contact@openwifi.pro"
            className="text-small text-muted-foreground hover:text-foreground transition-colors duration-300 animated-underline"
          >
            contact@openwifi.pro
          </a>
          
          <p className="text-small text-muted-foreground/50">
            Lancement 2025
          </p>
          
          <p className="text-small text-muted-foreground/50 flex items-center gap-2">
            Fait à Madagascar
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
