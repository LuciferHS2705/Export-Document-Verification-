import { Zap, Github, Twitter, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border/50 bg-muted/20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 tech-grid opacity-10" />
      
      <div className="container py-12 relative">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-soft">
                <Zap className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold">Xpo</span>
                <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest">
                  Export Validator
                </span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Pre-submission document checker for Indian exporters. Validate before you submit.
            </p>
          </div>
          
          {/* Links */}
          <div className="flex flex-wrap gap-12">
            <div>
              <h4 className="text-sm font-semibold mb-4">Product</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-primary transition-colors">Features</a></li>
                <li><Link to="/upload" className="hover:text-primary transition-colors">Validate Documents</Link></li>
                <li><a href="#problem" className="hover:text-primary transition-colors">Why Xpo</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-4">Resources</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">API Reference</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-4">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="h-9 w-9 flex items-center justify-center rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-colors">
                  <Github className="h-4 w-4" />
                </a>
                <a href="#" className="h-9 w-9 flex items-center justify-center rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-colors">
                  <Twitter className="h-4 w-4" />
                </a>
                <a href="#" className="h-9 w-9 flex items-center justify-center rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-colors">
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © 2024 Xpo. Built for Hackathon.
          </p>
          <div className="flex gap-6 text-xs text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
        
        {/* Disclaimer */}
        <div className="mt-8 p-4 rounded-xl bg-muted/50 border border-border/50">
          <p className="text-xs text-muted-foreground text-center">
            <strong className="text-foreground">Disclaimer:</strong> Xpo is a validation assistance tool only. It does not guarantee document acceptance by banks, customs, or government authorities. Always verify with your CHA or bank for final compliance.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
