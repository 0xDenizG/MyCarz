import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone } from "lucide-react";
import logo from "@assets/images/mycarz-logo.png";

interface HeaderProps {
  onBookingClick: () => void;
}

export default function Header({ onBookingClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <img 
            src={logo} 
            alt="MyCarz.ae" 
            className="h-10 w-auto"
            data-testid="img-header-logo"
          />

          <nav className="hidden md:flex items-center gap-8">
            <a 
              href="#services" 
              className="text-sm text-foreground hover-elevate rounded px-2 py-1"
              onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}
              data-testid="link-nav-services"
            >
              Services
            </a>
            <a 
              href="#booking" 
              className="text-sm text-foreground hover-elevate rounded px-2 py-1"
              onClick={(e) => { e.preventDefault(); scrollToSection('booking'); }}
              data-testid="link-nav-booking"
            >
              Book Now
            </a>
            <a 
              href="#emergency" 
              className="text-sm text-foreground hover-elevate rounded px-2 py-1"
              onClick={(e) => { e.preventDefault(); scrollToSection('emergency'); }}
              data-testid="link-nav-emergency"
            >
              Emergency
            </a>
            <a 
              href="tel:+971501234567"
              className="flex items-center gap-2 text-sm text-foreground hover-elevate rounded px-2 py-1"
              data-testid="link-nav-phone"
            >
              <Phone className="w-4 h-4" />
              +971 50 123 4567
            </a>
            <Button 
              onClick={onBookingClick}
              data-testid="button-header-book"
            >
              Book Service
            </Button>
          </nav>

          <button
            className="md:hidden p-2 hover-elevate rounded-md"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 pt-4 border-t border-border space-y-3">
            <a 
              href="#services" 
              className="block text-sm text-foreground hover-elevate rounded px-2 py-2"
              onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}
              data-testid="link-mobile-services"
            >
              Services
            </a>
            <a 
              href="#booking" 
              className="block text-sm text-foreground hover-elevate rounded px-2 py-2"
              onClick={(e) => { e.preventDefault(); scrollToSection('booking'); }}
              data-testid="link-mobile-booking"
            >
              Book Now
            </a>
            <a 
              href="#emergency" 
              className="block text-sm text-foreground hover-elevate rounded px-2 py-2"
              onClick={(e) => { e.preventDefault(); scrollToSection('emergency'); }}
              data-testid="link-mobile-emergency"
            >
              Emergency
            </a>
            <a 
              href="tel:+971501234567"
              className="block text-sm text-foreground hover-elevate rounded px-2 py-2"
              data-testid="link-mobile-phone"
            >
              <Phone className="w-4 h-4 inline mr-2" />
              +971 50 123 4567
            </a>
            <Button 
              className="w-full"
              onClick={onBookingClick}
              data-testid="button-mobile-book"
            >
              Book Service
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}
