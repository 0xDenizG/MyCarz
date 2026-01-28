import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarIcon, Loader2, CheckCircle } from "lucide-react";
import { format } from "date-fns";
import { sendBookingConfirmation } from "@/lib/emailjs";
import { useToast } from "@/hooks/use-toast";

export default function BookingSection() {
  const [serviceType, setServiceType] = useState("");
  const [vehicleMake, setVehicleMake] = useState("");
  const [vehicleModel, setVehicleModel] = useState("");
  const [vehicleYear, setVehicleYear] = useState("");
  const [date, setDate] = useState<Date>();
  const [timeSlot, setTimeSlot] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!serviceType || !vehicleMake || !vehicleModel || !vehicleYear || !date || !timeSlot || !name || !phone || !email) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields before submitting.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    const result = await sendBookingConfirmation({
      customerName: name,
      customerEmail: email,
      customerPhone: phone,
      serviceType,
      vehicleMake,
      vehicleModel,
      vehicleYear,
      appointmentDate: format(date, "PPP"),
      appointmentTime: timeSlot,
    });

    setIsSubmitting(false);

    if (result.success) {
      setIsSubmitted(true);
      toast({
        title: "Booking Confirmed!",
        description: "A confirmation email has been sent to your email address.",
      });
    } else {
      toast({
        title: "Booking Received",
        description: "Your booking has been received. We will contact you shortly.",
      });
    }
  };

  return (
    <section className="py-20 bg-muted/30" id="booking">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-semibold text-foreground mb-4" data-testid="text-booking-title">
            Book Your Service
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-booking-subtitle">
            Schedule your car service appointment online in minutes
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <Card data-testid="card-booking-form">
            <CardHeader>
              <CardTitle className="font-heading text-2xl">Service Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="service-type">Service Type</Label>
                <Select value={serviceType} onValueChange={setServiceType}>
                  <SelectTrigger id="service-type" data-testid="select-service-type">
                    <SelectValue placeholder="Select service type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="oil-change">Oil Change</SelectItem>
                    <SelectItem value="brake-service">Brake Service</SelectItem>
                    <SelectItem value="engine-repair">Engine Repair</SelectItem>
                    <SelectItem value="ac-maintenance">AC Maintenance</SelectItem>
                    <SelectItem value="tire-service">Tire Service</SelectItem>
                    <SelectItem value="diagnostic">Diagnostic Scanning</SelectItem>
                    <SelectItem value="battery">Battery Service</SelectItem>
                    <SelectItem value="detailing">Detailing</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="vehicle-make">Make</Label>
                  <Select value={vehicleMake} onValueChange={setVehicleMake}>
                    <SelectTrigger id="vehicle-make" data-testid="select-vehicle-make">
                      <SelectValue placeholder="Make" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="toyota">Toyota</SelectItem>
                      <SelectItem value="honda">Honda</SelectItem>
                      <SelectItem value="bmw">BMW</SelectItem>
                      <SelectItem value="mercedes">Mercedes</SelectItem>
                      <SelectItem value="nissan">Nissan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="vehicle-model">Model</Label>
                  <Input 
                    id="vehicle-model" 
                    placeholder="e.g., Camry" 
                    value={vehicleModel}
                    onChange={(e) => setVehicleModel(e.target.value)}
                    data-testid="input-vehicle-model"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="vehicle-year">Year</Label>
                  <Select value={vehicleYear} onValueChange={setVehicleYear}>
                    <SelectTrigger id="vehicle-year" data-testid="select-vehicle-year">
                      <SelectValue placeholder="Year" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2024">2024</SelectItem>
                      <SelectItem value="2023">2023</SelectItem>
                      <SelectItem value="2022">2022</SelectItem>
                      <SelectItem value="2021">2021</SelectItem>
                      <SelectItem value="2020">2020</SelectItem>
                      <SelectItem value="2019">2019</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Preferred Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button 
                        variant="outline" 
                        className="w-full justify-start text-left"
                        data-testid="button-date-picker"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" selected={date} onSelect={setDate} />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="time-slot">Time Slot</Label>
                  <Select value={timeSlot} onValueChange={setTimeSlot}>
                    <SelectTrigger id="time-slot" data-testid="select-time-slot">
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="9am">9:00 AM</SelectItem>
                      <SelectItem value="11am">11:00 AM</SelectItem>
                      <SelectItem value="2pm">2:00 PM</SelectItem>
                      <SelectItem value="4pm">4:00 PM</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-contact-info">
            <CardHeader>
              <CardTitle className="font-heading text-2xl">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input 
                  id="name" 
                  placeholder="John Doe" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  data-testid="input-name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input 
                  id="phone" 
                  type="tel" 
                  placeholder="+971 50 727 6413" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  data-testid="input-phone"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="john@example.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  data-testid="input-email"
                />
              </div>

              <div className="pt-4 space-y-4">
                <div className="p-4 bg-muted rounded-md" data-testid="booking-summary">
                  <h3 className="font-heading font-semibold mb-3">Booking Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Service:</span>
                      <span className="font-medium">{serviceType || "Not selected"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Vehicle:</span>
                      <span className="font-medium">
                        {vehicleMake && vehicleModel ? `${vehicleMake} ${vehicleModel}` : "Not selected"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Date:</span>
                      <span className="font-medium">{date ? format(date, "PPP") : "Not selected"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Time:</span>
                      <span className="font-medium">{timeSlot || "Not selected"}</span>
                    </div>
                  </div>
                </div>

                {isSubmitted ? (
                  <Button 
                    className="w-full bg-green-600 hover:bg-green-600" 
                    size="lg"
                    disabled
                    data-testid="button-booking-success"
                  >
                    <CheckCircle className="mr-2 h-5 w-5" />
                    Booking Confirmed
                  </Button>
                ) : (
                  <Button 
                    className="w-full" 
                    size="lg"
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    data-testid="button-submit-booking"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending Confirmation...
                      </>
                    ) : (
                      "Confirm Booking"
                    )}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
