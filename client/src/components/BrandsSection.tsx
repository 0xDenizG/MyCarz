import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { SiToyota, SiBmw, SiMercedes, SiAudi, SiNissan, SiHonda, SiFord, SiChevrolet, SiHyundai, SiKia, SiVolkswagen, SiMazda } from "react-icons/si";

const brands = [
  { name: "Toyota", icon: SiToyota },
  { name: "BMW", icon: SiBmw },
  { name: "Mercedes-Benz", icon: SiMercedes },
  { name: "Audi", icon: SiAudi },
  { name: "Nissan", icon: SiNissan },
  { name: "Honda", icon: SiHonda },
  { name: "Ford", icon: SiFord },
  { name: "Chevrolet", icon: SiChevrolet },
  { name: "Hyundai", icon: SiHyundai },
  { name: "Kia", icon: SiKia },
  { name: "Volkswagen", icon: SiVolkswagen },
  { name: "Mazda", icon: SiMazda },
];

export default function BrandsSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl md:text-5xl font-semibold text-foreground mb-4" data-testid="text-brands-title">
            We Service All Brands
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-brands-subtitle">
            Expert care for every make and model
          </p>
        </div>
        
        <InfiniteSlider gap={48} reverse duration={30} className="py-8">
          {brands.map((brand, index) => {
            const Icon = brand.icon;
            return (
              <div 
                key={index}
                className="flex items-center justify-center"
                data-testid={`brand-icon-${index}`}
              >
                <Icon className="h-16 w-16 text-muted-foreground/60 hover:text-primary transition-colors" />
              </div>
            );
          })}
        </InfiniteSlider>
      </div>
    </section>
  );
}
