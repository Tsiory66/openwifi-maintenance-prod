import { useState } from "react";
import { toast } from "@/hooks/use-toast";
import { useReveal } from "@/hooks/useReveal";

const EmailSignupSection = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const { ref, isVisible } = useReveal(0.2);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      toast({
        title: "Email requis",
        description: "Veuillez entrer votre adresse email.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: "Vous êtes inscrit !",
      description: "Vous serez parmi les premiers informés du lancement.",
    });
    
    setEmail("");
    setIsSubmitting(false);
  };

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="section-spacing">
      <div className="container-narrow max-w-3xl">
        <form 
          onSubmit={handleSubmit} 
          className={`relative transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Glow effect on focus */}
          <div 
            className={`absolute -inset-8 bg-foreground/5 blur-3xl transition-opacity duration-700 ${
              isFocused ? 'opacity-100' : 'opacity-0'
            }`}
          />
          
          <div className="relative flex flex-col sm:flex-row gap-6 sm:gap-0 items-stretch">
            <div className="flex-1 relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="votre@email.com"
                className="input-primary text-lg sm:text-xl"
                disabled={isSubmitting}
              />
              <div 
                className={`absolute bottom-0 left-0 h-0.5 bg-foreground transition-all duration-500 ${
                  isFocused ? 'w-full' : 'w-0'
                }`}
              />
            </div>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary sm:ml-8 disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {isSubmitting ? (
                  <span className="inline-block w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    Je veux être le premier averti
                    <svg 
                      className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </>
                )}
              </span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default EmailSignupSection;
