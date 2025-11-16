import { useRef } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import BrandsSection from "@/components/BrandsSection";
import BookingSection from "@/components/BookingSection";
import EmergencySection from "@/components/EmergencySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";

export default function Home() {
  const bookingRef = useRef<HTMLDivElement>(null);
  const emergencyRef = useRef<HTMLDivElement>(null);

  const scrollToBooking = () => {
    bookingRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToEmergency = () => {
    emergencyRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      <Header onBookingClick={scrollToBooking} />
      
      <main>
        <HeroSection 
          onBookService={scrollToBooking}
          onEmergencyClick={scrollToEmergency}
        />
        
        <BrandsSection />
        
        <ServicesSection />
        
        <div ref={bookingRef}>
          <BookingSection />
        </div>
        
        <div ref={emergencyRef}>
          <EmergencySection />
        </div>
        
        <TestimonialsSection />
      </main>
      
      <Footer />
    </div>
  );
}
