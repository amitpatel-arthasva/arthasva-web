import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Arthasva
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-foreground hover:text-accent transition-colors">Home</Link>
            <Link to="/about" className="text-foreground hover:text-accent transition-colors">About</Link>
            <Link to="/services" className="text-foreground hover:text-accent transition-colors">Services</Link>
            <Link to="/products" className="text-foreground hover:text-accent transition-colors">Products</Link>
            <Link to="/case-studies" className="text-foreground hover:text-accent transition-colors">Case Studies</Link>
            <Link to="/schedule">
              <Button className="bg-gradient-to-r from-accent to-secondary hover:opacity-90 transition-opacity">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <div className="px-4 pt-2 pb-4 space-y-2">
            <Link to="/" onClick={() => setIsOpen(false)} className="block w-full text-left px-3 py-2 rounded-lg hover:bg-muted transition-colors">Home</Link>
            <Link to="/about" onClick={() => setIsOpen(false)} className="block w-full text-left px-3 py-2 rounded-lg hover:bg-muted transition-colors">About</Link>
            <Link to="/services" onClick={() => setIsOpen(false)} className="block w-full text-left px-3 py-2 rounded-lg hover:bg-muted transition-colors">Services</Link>
            <Link to="/products" onClick={() => setIsOpen(false)} className="block w-full text-left px-3 py-2 rounded-lg hover:bg-muted transition-colors">Products</Link>
            <Link to="/case-studies" onClick={() => setIsOpen(false)} className="block w-full text-left px-3 py-2 rounded-lg hover:bg-muted transition-colors">Case Studies</Link>
            <Link to="/schedule" onClick={() => setIsOpen(false)}>
              <Button className="w-full bg-gradient-to-r from-accent to-secondary hover:opacity-90 transition-opacity">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
