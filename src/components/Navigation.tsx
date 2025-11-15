import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-google rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">GD</span>
            </div>
            <span className="font-bold text-xl text-foreground">GDGC</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("events")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Events
            </button>
            <button
              onClick={() => scrollToSection("highlights")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Highlights
            </button>
            <button
              onClick={() => scrollToSection("why-join")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Why Join
            </button>
            <Button
              onClick={() => scrollToSection("register")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Register
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-3 animate-fade-in">
            <button
              onClick={() => scrollToSection("events")}
              className="block w-full text-left px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors"
            >
              Events
            </button>
            <button
              onClick={() => scrollToSection("highlights")}
              className="block w-full text-left px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors"
            >
              Highlights
            </button>
            <button
              onClick={() => scrollToSection("why-join")}
              className="block w-full text-left px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors"
            >
              Why Join
            </button>
            <Button
              onClick={() => scrollToSection("register")}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Register
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
