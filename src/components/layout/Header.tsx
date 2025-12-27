import { Package, FileCheck, Zap } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const Header = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/90 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-glow transition-all duration-300 group-hover:shadow-glow-lg group-hover:scale-105">
            <Zap className="h-5 w-5" />
            <div className="absolute inset-0 rounded-xl bg-primary/20 blur-md -z-10" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-foreground">
              Xpo
            </span>
            <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest">
              Export Validator
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className={cn(
              "text-sm font-medium transition-colors animated-underline",
              isHome ? "text-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            Home
          </Link>
          <Link
            to="/upload"
            className={cn(
              "text-sm font-medium transition-colors animated-underline",
              location.pathname === "/upload" ? "text-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            Validate
          </Link>
          <a
            href="#features"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors animated-underline"
          >
            Features
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/upload">
            <Button variant="hero" size="default" className="gap-2 group">
              <FileCheck className="h-4 w-4 transition-transform group-hover:scale-110" />
              <span className="hidden sm:inline">Start Validation</span>
              <span className="sm:hidden">Start</span>
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
