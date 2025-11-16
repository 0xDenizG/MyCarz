import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, MessageCircle } from "lucide-react";
import emergencyImage from "@assets/generated_images/Emergency_roadside_assistance_Dubai_77c2779e.png";

export default function EmergencySection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [issue, setIssue] = useState("");

  const handleEmergencySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Emergency request submitted:", { name, phone, location, issue });
  };

  return (
    <section className="py-20 relative overflow-hidden" id="emergency">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${emergencyImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#00732F]/90 to-[#00732F]/70" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-semibold text-white mb-4" data-testid="text-emergency-title">
            24/7 Emergency Assistance
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto" data-testid="text-emergency-subtitle">
            Stranded on the road? We're here to help anytime, anywhere in Dubai
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <Card className="backdrop-blur-sm bg-background/95" data-testid="card-emergency-contact">
            <CardHeader>
              <CardTitle className="font-heading text-2xl">Emergency Contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="p-6 bg-primary/10 rounded-md text-center">
                  <p className="text-sm text-muted-foreground mb-2">Call us now</p>
                  <a 
                    href="tel:+971501234567" 
                    className="text-4xl font-heading font-bold text-primary block hover-elevate rounded-md p-2"
                    data-testid="link-emergency-phone"
                  >
                    +971 50 123 4567
                  </a>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Button 
                    size="lg" 
                    className="w-full"
                    onClick={() => window.location.href = 'tel:+971501234567'}
                    data-testid="button-call-now"
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Call Now
                  </Button>
                  
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="w-full"
                    onClick={() => window.open('https://wa.me/971501234567', '_blank')}
                    data-testid="button-whatsapp"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    WhatsApp
                  </Button>
                </div>

                <div className="pt-4 border-t">
                  <h3 className="font-heading font-semibold mb-3">What We Offer</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">•</span>
                      <span>Quick response within 30 minutes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">•</span>
                      <span>Battery jump-start service</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">•</span>
                      <span>Tire change and repair</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">•</span>
                      <span>Fuel delivery service</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">•</span>
                      <span>Towing service available</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-sm bg-background/95" data-testid="card-emergency-form">
            <CardHeader>
              <CardTitle className="font-heading text-2xl">Quick Emergency Form</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleEmergencySubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="emergency-name">Your Name</Label>
                  <Input 
                    id="emergency-name" 
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    data-testid="input-emergency-name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="emergency-phone">Phone Number</Label>
                  <Input 
                    id="emergency-phone" 
                    type="tel" 
                    placeholder="+971 50 123 4567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    data-testid="input-emergency-phone"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="emergency-location">Location in Dubai</Label>
                  <Select value={location} onValueChange={setLocation}>
                    <SelectTrigger id="emergency-location" data-testid="select-emergency-location">
                      <SelectValue placeholder="Select your location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dubai-marina">Dubai Marina</SelectItem>
                      <SelectItem value="downtown">Downtown Dubai</SelectItem>
                      <SelectItem value="jbr">JBR</SelectItem>
                      <SelectItem value="deira">Deira</SelectItem>
                      <SelectItem value="bur-dubai">Bur Dubai</SelectItem>
                      <SelectItem value="jumeirah">Jumeirah</SelectItem>
                      <SelectItem value="business-bay">Business Bay</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="emergency-issue">Describe the Issue</Label>
                  <Textarea 
                    id="emergency-issue" 
                    placeholder="e.g., Car won't start, flat tire on Sheikh Zayed Road..."
                    rows={4}
                    value={issue}
                    onChange={(e) => setIssue(e.target.value)}
                    data-testid="textarea-emergency-issue"
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full" 
                  size="lg"
                  data-testid="button-submit-emergency"
                >
                  Request Emergency Assistance
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
