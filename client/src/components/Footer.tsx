import { Phone, Mail, MapPin } from "lucide-react";
import { SiInstagram, SiFacebook, SiGooglemaps } from "react-icons/si";
import logo from "@assets/images/mycarz-logo-dark.png";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-card-border">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <img 
              src={logo} 
              alt="MyCarz.ae" 
              className="h-10 w-auto mb-4"
              data-testid="img-footer-logo"
            />
            <p className="text-sm text-muted-foreground mb-4">
              Your trusted partner for premium car service and maintenance in Dubai.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/mycarzcom/" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-md bg-muted flex items-center justify-center hover-elevate active-elevate-2"
                data-testid="link-instagram"
              >
                <SiInstagram className="w-4 h-4" />
              </a>
              <a 
                href="https://www.facebook.com/share/1Aa7PeDWuz/" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-md bg-muted flex items-center justify-center hover-elevate active-elevate-2"
                data-testid="link-facebook"
              >
                <SiFacebook className="w-4 h-4" />
              </a>
              <a 
                href="https://maps.app.goo.gl/5G7mt6Mngpu2aMhMA" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-md bg-muted flex items-center justify-center hover-elevate active-elevate-2"
                data-testid="link-google-maps"
              >
                <SiGooglemaps className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#services" className="hover-elevate rounded px-1 inline-block" data-testid="link-services">Services</a></li>
              <li><a href="#booking" className="hover-elevate rounded px-1 inline-block" data-testid="link-booking">Book Appointment</a></li>
              <li><a href="#emergency" className="hover-elevate rounded px-1 inline-block" data-testid="link-emergency-footer">Recovery Service</a></li>
              <li><a href="#about" className="hover-elevate rounded px-1 inline-block" data-testid="link-about">About Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Engine Repair</li>
              <li>Oil Change</li>
              <li>Brake Service</li>
              <li>AC Maintenance</li>
              <li>Tire Service</li>
              <li>Detailing</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 text-primary" />
                <a href="tel:+971501234567" className="hover-elevate rounded px-1 inline-block" data-testid="link-phone-footer">
                  +971 50 727 6413
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 text-primary" />
                <a href="mailto:info@mycarz.ae" className="hover-elevate rounded px-1 inline-block" data-testid="link-email-footer">
                  hello@my-carz.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-primary" />
                <span>First Al Khail St. Al Quoz, Dubai, UAE</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p data-testid="text-copyright">&copy; 2026 My-Carz.com | All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
