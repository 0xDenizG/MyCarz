import { Card, CardContent } from "@/components/ui/card";
import { Wrench, Droplet, Disc, Wind, Gauge, Battery, Sparkles, Search } from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "Engine Repair",
    description: "Expert diagnostics and repair for all engine types with state-of-the-art equipment."
  },
  {
    icon: Droplet,
    title: "Oil Change",
    description: "Premium oil change service using high-quality lubricants for optimal performance."
  },
  {
    icon: Disc,
    title: "Brake Service",
    description: "Complete brake inspection, repair, and replacement for your safety."
  },
  {
    icon: Wind,
    title: "AC Maintenance",
    description: "Keep cool in Dubai's heat with our AC repair and recharge services."
  },
  {
    icon: Gauge,
    title: "Tire Service",
    description: "Tire rotation, balancing, alignment, and replacement services."
  },
  {
    icon: Battery,
    title: "Battery Replacement",
    description: "Quick battery testing and replacement with premium brands."
  },
  {
    icon: Search,
    title: "Diagnostic Scanning",
    description: "Advanced computerized diagnostics to identify any issues accurately."
  },
  {
    icon: Sparkles,
    title: "Detailing",
    description: "Professional car detailing to keep your vehicle looking pristine."
  }
];

export default function ServicesSection() {
  return (
    <section className="py-20 bg-background" id="services">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-semibold text-foreground mb-4" data-testid="text-services-title">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-services-subtitle">
            Comprehensive automotive care solutions for all your vehicle needs
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index} 
                className="hover-elevate active-elevate-2 transition-all duration-300"
                data-testid={`card-service-${index}`}
              >
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-md bg-primary/10 flex items-center justify-center">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold mb-2 text-foreground" data-testid={`text-service-title-${index}`}>
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed" data-testid={`text-service-description-${index}`}>
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
