import { ArrowRight, FileCheck, Shield, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      <div className="absolute inset-0 tech-grid opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          {/* Icon */}
          <div className="inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-glow-lg mb-8 animate-pulse-glow">
            <Zap className="h-10 w-10" />
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Validate Your Documents?
          </h2>
          <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
            Upload your Commercial Invoice and Packing List to check for compliance 
            and consistency before submission. Get instant results.
          </p>
          
          <Link to="/upload">
            <Button variant="hero" size="xl" className="gap-3 group shadow-glow hover:shadow-glow-lg transition-all duration-300">
              <FileCheck className="h-5 w-5 transition-transform group-hover:scale-110" />
              Upload Documents Now
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>

          {/* Trust badges */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" />
              <span>Secure Processing</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-primary" />
              <span>Instant Results</span>
            </div>
          </div>

          <p className="mt-8 text-sm text-muted-foreground">
            Currently supporting exports to <strong className="text-foreground">USA</strong> in the <strong className="text-foreground">Textiles</strong> category
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
