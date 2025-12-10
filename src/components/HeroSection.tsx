import { useEffect, useState } from "react";

const HeroSection = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Subtle grid background */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(to right, hsl(var(--foreground)) 1px, transparent 1px),
              linear-gradient(to bottom, hsl(var(--foreground)) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px'
          }}
        />
      </div>

      <div className="container-narrow text-center relative z-10">
        <div className="overflow-hidden">
          <h1 
            className={`text-hero transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
            }`}
          >
            OpenWiFi
          </h1>
        </div>
        <div className="overflow-hidden mt-2">
          <h1 
            className={`text-hero transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] delay-150 ${
              isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
            }`}
          >
            bientôt
          </h1>
        </div>
        <div className="overflow-hidden mt-2">
          <h1 
            className={`text-hero transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] delay-300 ${
              isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
            }`}
          >
            disponible
          </h1>
        </div>

        {/* Scroll indicator */}
        <div 
          className={`absolute bottom-12 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-1000 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="w-px h-16 bg-gradient-to-b from-foreground/40 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
