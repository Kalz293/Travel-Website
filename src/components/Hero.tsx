import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-beach.jpg";
const Hero = () => {
  return <section className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src={heroImage} alt="Beautiful tropical beach with crystal clear water" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute top-1/4 right-1/4 w-20 h-20 rounded-full bg-primary/20 blur-2xl animate-float-slow" />
      <div className="absolute bottom-1/3 right-1/3 w-32 h-32 rounded-full bg-secondary/20 blur-3xl animate-float" style={{
      animationDelay: "2s"
    }} />

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/80 backdrop-blur-sm text-accent-foreground text-sm font-medium mb-6 animate-fade-in opacity-0">
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span>Handpicked travel experiences</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-foreground leading-tight mb-6 animate-slide-up opacity-0" style={{
          animationDelay: "0.15s"
        }}>
            Your Next{" "}
            <span className="text-gradient-ocean relative">
              Adventure
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none">
                <path d="M0 4C40 4 40 7 80 7C120 7 120 1 160 1C200 1 200 4 200 4" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" className="animate-pulse" />
              </svg>
            </span>{" "}
            Awaits
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg animate-fade-in opacity-0" style={{
          animationDelay: "0.3s"
        }}>
            From peaceful beaches to vibrant city escapes, discover travel experiences handpicked to match your style.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in opacity-0" style={{
          animationDelay: "0.45s"
        }}>
            <Button variant="hero" size="xl" className="group">
              Book Your Trip Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </div>

          {/* Scroll Indicator */}
          
        </div>
      </div>

      {/* Bottom Decorative Scroll */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        
      </div>
    </section>;
};
export default Hero;