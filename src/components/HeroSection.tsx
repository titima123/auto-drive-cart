import { ArrowDown } from "lucide-react";
import heroCar from "@/assets/hero-car.jpg";

interface HeroSectionProps {
  onScrollToCatalogue: () => void;
}

export function HeroSection({ onScrollToCatalogue }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroCar}
          alt="Porsche GT3 hero"
          className="w-full h-full object-cover object-center"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <div className="max-w-xl">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 mb-6 animate-fade-up">
            <div className="accent-line" />
            <span
              className="text-xs uppercase tracking-[0.2em] font-semibold"
              style={{ color: "hsl(var(--orange))" }}
            >
              Collection Exclusive 2024
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tight mb-6 animate-fade-up animate-fade-up-delay-1">
            CONDUISEZ{" "}
            <span style={{ color: "hsl(var(--orange))" }}>L'EXCELLENCE</span>
          </h1>

          {/* Subtext */}
          <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-md animate-fade-up animate-fade-up-delay-2">
            Découvrez notre sélection de véhicules d'exception. Ferrari, Lamborghini, McLaren — les icônes de la performance à portée de main.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 animate-fade-up animate-fade-up-delay-3">
            <button
              onClick={onScrollToCatalogue}
              className="flex items-center gap-2 px-8 py-4 rounded font-bold uppercase tracking-wider text-white text-sm transition-all duration-200 hover:opacity-90 hover:scale-105 active:scale-95"
              style={{ background: "var(--gradient-orange)", boxShadow: "var(--shadow-orange)" }}
            >
              Explorer le catalogue
            </button>
            <button
              onClick={onScrollToCatalogue}
              className="flex items-center gap-2 px-8 py-4 rounded border border-border/60 text-sm font-semibold uppercase tracking-wider text-foreground hover:border-primary/50 hover:text-primary transition-all duration-200"
            >
              En savoir plus
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-10 mt-14 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            {[
              { value: "50+", label: "Modèles" },
              { value: "15", label: "Marques" },
              { value: "100%", label: "Garantie" },
            ].map((stat) => (
              <div key={stat.label}>
                <p
                  className="text-3xl font-black"
                  style={{ fontFamily: "Rajdhani, sans-serif", color: "hsl(var(--orange))" }}
                >
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={onScrollToCatalogue}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ArrowDown size={16} />
      </button>
    </section>
  );
}
