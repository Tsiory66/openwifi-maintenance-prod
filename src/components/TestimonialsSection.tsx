import { useReveal } from "@/hooks/useReveal";

const TestimonialsSection = () => {
  const { ref, isVisible } = useReveal(0.1);
  
  const testimonials = [
    {
      quote: "J'ai mis OpenWiFi dans mon taxi-brousse Tana–Tamatave → +180 000 Ar de plus par mois sans rien faire.",
      author: "Tianoma",
      role: "Chauffeur ligne 182",
      highlight: "+180 000 Ar",
    },
    {
      quote: "Mon cyber à Ampefiloha fait x3 de chiffre depuis qu'on vend des vouchers 1h/3h/24h.",
      author: "Niry",
      role: "Gérant Cyber Tsaralahy",
      highlight: "x3",
    },
    {
      quote: "Dans mon resto à Analakely, les clients restent plus longtemps et paient leur WiFi → +40% de tickets moyens.",
      author: "Mamy",
      role: "Le Glacier",
      highlight: "+40%",
    },
  ];

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="section-spacing">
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
            Ils en parlent déjà
          </h2>
          <div 
            className={`h-px bg-foreground/20 transition-all duration-1000 ${
              isVisible ? 'w-12' : 'w-0'
            }`}
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.author} 
              className={`testimonial-card transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${300 + index * 150}ms` }}
            >
              {/* Large highlight number */}
              <div className="text-4xl sm:text-5xl font-black text-foreground/10 mb-6 group-hover:text-foreground/20 transition-colors duration-500">
                {testimonial.highlight}
              </div>
              
              <blockquote className="text-body text-foreground/70 leading-relaxed">
                "{testimonial.quote}"
              </blockquote>
              
              <div className="mt-8 pt-6 border-t border-border/50">
                <p className="font-semibold text-lg tracking-tight">{testimonial.author}</p>
                <p className="text-small text-muted-foreground mt-2">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
