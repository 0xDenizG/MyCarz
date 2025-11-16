import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import authorizedServiceIcon from "@assets/trust-icons/authorized-service.png";
import certifiedTechniciansIcon from "@assets/trust-icons/certified-technicians.png";
import serviceWarrantyIcon from "@assets/trust-icons/service-warranty.png";

const testimonials = [
  {
    name: "Ahmed Al Maktoum",
    vehicle: "BMW 5 Series",
    rating: 5,
    text: "Outstanding service! The team at MyCarz.ae took excellent care of my BMW. Professional, fast, and transparent pricing. Highly recommend!",
    initials: "AM"
  },
  {
    name: "Sarah Johnson",
    vehicle: "Mercedes C-Class",
    rating: 5,
    text: "Best car service in Dubai! They diagnosed and fixed my AC issue quickly. The online booking made it so convenient. Will definitely return.",
    initials: "SJ"
  },
  {
    name: "Mohammed Hassan",
    vehicle: "Toyota Camry",
    rating: 5,
    text: "Exceptional experience from start to finish. Fair prices, expert technicians, and great customer service. My go-to place for all car maintenance.",
    initials: "MH"
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-semibold text-foreground mb-4" data-testid="text-testimonials-title">
            What Our Customers Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-testimonials-subtitle">
            Trusted by thousands of car owners across Dubai
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover-elevate transition-all duration-300" data-testid={`card-testimonial-${index}`}>
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4" data-testid={`rating-${index}`}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>

                <p className="text-foreground mb-6 leading-relaxed" data-testid={`text-testimonial-quote-${index}`}>
                  "{testimonial.text}"
                </p>

                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-heading font-semibold text-foreground" data-testid={`text-testimonial-name-${index}`}>
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-muted-foreground" data-testid={`text-testimonial-vehicle-${index}`}>
                      {testimonial.vehicle}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 flex justify-center gap-8 flex-wrap">
          <div className="text-center" data-testid="certification-uae">
            <div className="w-20 h-20 mx-auto mb-3 rounded-md bg-muted flex items-center justify-center p-3">
              <img 
                src={authorizedServiceIcon} 
                alt="Authorized Service"
                className="w-full h-full object-contain"
                data-testid="img-authorized-service"
              />
            </div>
            <p className="text-sm text-muted-foreground">Authorized Service</p>
          </div>
          <div className="text-center" data-testid="certification-certified">
            <div className="w-20 h-20 mx-auto mb-3 rounded-md bg-muted flex items-center justify-center p-3">
              <img 
                src={certifiedTechniciansIcon} 
                alt="Certified Technicians"
                className="w-full h-full object-contain"
                data-testid="img-certified-technicians"
              />
            </div>
            <p className="text-sm text-muted-foreground">Certified Technicians</p>
          </div>
          <div className="text-center" data-testid="certification-warranty">
            <div className="w-20 h-20 mx-auto mb-3 rounded-md bg-muted flex items-center justify-center p-3">
              <img 
                src={serviceWarrantyIcon} 
                alt="Service Warranty"
                className="w-full h-full object-contain"
                data-testid="img-service-warranty"
              />
            </div>
            <p className="text-sm text-muted-foreground">Service Warranty</p>
          </div>
        </div>
      </div>
    </section>
  );
}
