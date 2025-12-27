import { ArrowRight, FileCheck, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden py-24 lg:py-36">
      {/* Background effects */}
      <div className="absolute inset-0 tech-grid opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      
      {/* Animated gradient orbs */}
      <div className="gradient-orb top-20 -left-20 w-[500px] h-[500px] bg-primary/10" />
      <div className="gradient-orb bottom-20 -right-20 w-[600px] h-[600px] bg-accent/10" style={{ animationDelay: '-7s' }} />
      <div className="gradient-orb top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5" style={{ animationDelay: '-14s' }} />
      
      <div className="container relative">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm px-5 py-2 text-sm font-medium text-primary mb-8 animate-fade-in shadow-glow">
            <Sparkles className="h-4 w-4" />
            <span>AI-Powered Document Validation</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-6 animate-slide-up">
            Stop Document Rejections{" "}
            <span className="gradient-text">Before They Happen</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 animate-slide-up leading-relaxed" style={{ animationDelay: "0.1s" }}>
            Xpo validates your Commercial Invoice and Packing List for compliance 
            and consistency—catching errors that cause costly delays, before you submit.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Link to="/upload">
              <Button variant="hero" size="xl" className="gap-3 group shadow-glow hover:shadow-glow-lg transition-all duration-300">
                <FileCheck className="h-5 w-5 transition-transform group-hover:scale-110" />
                Upload Documents
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Button variant="outline" size="xl" className="border-border/50 hover:bg-secondary" asChild>
              <a href="#problem">Learn More</a>
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-xl mx-auto animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold gradient-text">95%</div>
              <div className="text-xs sm:text-sm text-muted-foreground mt-1">Error Detection</div>
            </div>
            <div className="text-center border-x border-border/50">
              <div className="text-3xl sm:text-4xl font-bold gradient-text">&lt;2s</div>
              <div className="text-xs sm:text-sm text-muted-foreground mt-1">Validation Time</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold gradient-text">100+</div>
              <div className="text-xs sm:text-sm text-muted-foreground mt-1">Checks Performed</div>
            </div>
          </div>

          {/* Trust indicator */}
          <div className="mt-12 flex items-center justify-center gap-2 text-sm text-muted-foreground animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <ShieldCheck className="h-4 w-4 text-primary" />
            <span>Designed for first-time and small-scale Indian exporters</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
