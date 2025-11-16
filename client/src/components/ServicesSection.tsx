import { Card, CardContent } from "@/components/ui/card";
import engineRepairIcon from "@assets/service-icons/engine-repair.png";
import oilChangeIcon from "@assets/service-icons/oil-change.png";
import brakeServiceIcon from "@assets/service-icons/brake-service.png";
import acMaintenanceIcon from "@assets/service-icons/ac-maintenance.png";
import tireServiceIcon from "@assets/service-icons/tire-service.png";
import batteryReplacementIcon from "@assets/service-icons/battery-replacement.png";
import diagnosticScanningIcon from "@assets/service-icons/diagnostic-scanning.png";
import detailingIcon from "@assets/service-icons/detailing.png";

const services = [
  {
    icon: engineRepairIcon,
    title: "Engine Repair",
    description: "Expert diagnostics and repair for all engine types with state-of-the-art equipment."
  },
  {
    icon: oilChangeIcon,
    title: "Oil Change",
    description: "Premium oil change service using high-quality lubricants for optimal performance."
  },
  {
    icon: brakeServiceIcon,
    title: "Brake Service",
    description: "Complete brake inspection, repair, and replacement for your safety."
  },
  {
    icon: acMaintenanceIcon,
    title: "AC Maintenance",
    description: "Keep cool in Dubai's heat with our AC repair and recharge services."
  },
  {
    icon: tireServiceIcon,
    title: "Tire Service",
    description: "Tire rotation, balancing, alignment, and replacement services."
  },
  {
    icon: batteryReplacementIcon,
    title: "Battery Replacement",
    description: "Quick battery testing and replacement with premium brands."
  },
  {
    icon: diagnosticScanningIcon,
    title: "Diagnostic Scanning",
    description: "Advanced computerized diagnostics to identify any issues accurately."
  },
  {
    icon: detailingIcon,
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
            return (
              <Card 
                key={index} 
                className="hover-elevate active-elevate-2 transition-all duration-300"
                data-testid={`card-service-${index}`}
              >
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-md bg-primary/10 flex items-center justify-center p-2">
                    <img 
                      src={service.icon} 
                      alt={service.title}
                      className="w-full h-full object-contain"
                      data-testid={`img-service-icon-${index}`}
                    />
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
