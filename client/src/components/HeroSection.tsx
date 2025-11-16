import { Button } from "@/components/ui/button";
import { Phone, Calendar } from "lucide-react";
import heroImage from "@assets/generated_images/Premium_car_service_hero_cf0484a3.png";

interface HeroSectionProps {
  onBookService: () => void;
  onEmergencyClick: () => void;
}

export default function HeroSection({ onBookService, onEmergencyClick }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-50"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
        <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight" data-testid="text-hero-title">
          Premium Car Service
          <br />
          <span className="text-primary">You Can Trust</span>
        </h1>
        
        <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-12 leading-relaxed" data-testid="text-hero-subtitle">
          Expert automotive care and maintenance in Dubai. Professional service for all makes and models with certified technicians.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg"
            className="text-base px-8 backdrop-blur-md bg-primary border border-primary-border"
            onClick={onBookService}
            data-testid="button-book-service"
          >
            <Calendar className="w-5 h-5 mr-2" />
            Book Service Now
          </Button>
          
          <Button 
            size="lg"
            variant="outline"
            className="text-base px-8 backdrop-blur-md bg-background/10 border-white/30 text-white hover:bg-white/20"
            onClick={onEmergencyClick}
            data-testid="button-emergency"
          >
            <Phone className="w-5 h-5 mr-2" />
            Emergency Assistance
          </Button>
        </div>
        
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="text-center" data-testid="stat-experience">
            <div className="text-4xl font-heading font-bold text-white mb-2">15+</div>
            <div className="text-sm text-white/80">Years Experience</div>
          </div>
          <div className="text-center" data-testid="stat-customers">
            <div className="text-4xl font-heading font-bold text-white mb-2">10K+</div>
            <div className="text-sm text-white/80">Happy Customers</div>
          </div>
          <div className="text-center" data-testid="stat-availability">
            <div className="text-4xl font-heading font-bold text-white mb-2">24/7</div>
            <div className="text-sm text-white/80">Available Support</div>
          </div>
        </div>
      </div>
    </section>
  );
}
