import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Clock, DollarSign, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  bookingDate: Date | undefined;
  timeSlot: string;
  amount: string;
}

interface BookingFormProps {
  onBookingCreated: (clientSecret: string, bookingId: string) => void;
}

export default function BookingForm({ onBookingCreated }: BookingFormProps) {
  const [formData, setFormData] = useState<BookingFormData>({
    name: "",
    email: "",
    phone: "",
    service: "",
    bookingDate: undefined,
    timeSlot: "",
    amount: "",
  });
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof BookingFormData, string>>>({});
  const { toast } = useToast();

  const services = [
    { id: "consultation", name: "Business Consultation", price: 150, duration: "1 hour" },
    { id: "web-development", name: "Web Development", price: 500, duration: "Project-based" },
    { id: "digital-marketing", name: "Digital Marketing Strategy", price: 300, duration: "2 hours" },
    { id: "brand-design", name: "Brand Design", price: 800, duration: "Project-based" },
  ];

  const timeSlots = [
    "9:00 AM - 10:00 AM",
    "10:00 AM - 11:00 AM", 
    "11:00 AM - 12:00 PM",
    "2:00 PM - 3:00 PM",
    "3:00 PM - 4:00 PM",
    "4:00 PM - 5:00 PM",
  ];

  const createBooking = useMutation({
    mutationFn: async (data: BookingFormData) => {
      if (!data.bookingDate) {
        throw new Error("Booking date is required");
      }
      
      const response = await apiRequest("POST", "/api/booking", {
        ...data,
        bookingDate: data.bookingDate.toISOString(),
      });
      return response.json();
    },
    onSuccess: (data) => {
      onBookingCreated(data.clientSecret, data.bookingId);
    },
    onError: (error: any) => {
      toast({
        title: "Booking failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof BookingFormData, string>> = {};

    if (!formData.name.trim()) {
      errors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email address";
    }

    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required";
    }

    if (!formData.service) {
      errors.service = "Please select a service";
    }

    if (!formData.bookingDate) {
      errors.bookingDate = "Please select a booking date";
    }

    if (!formData.timeSlot) {
      errors.timeSlot = "Please select a time slot";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      createBooking.mutate(formData);
    }
  };

  const handleInputChange = (field: keyof BookingFormData, value: string | Date | undefined) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleServiceChange = (serviceId: string) => {
    const selectedService = services.find(s => s.id === serviceId);
    if (selectedService) {
      setFormData(prev => ({
        ...prev,
        service: selectedService.name,
        amount: selectedService.price.toString()
      }));
    }
  };

  const selectedService = services.find(s => s.name === formData.service);

  return (
    <Card className="max-w-2xl mx-auto shadow-lg border border-border">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center text-foreground">
          Book Your Service
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6" data-testid="booking-form">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="booking-name" className="block text-sm font-medium text-foreground mb-2">
                Full Name
              </Label>
              <Input
                type="text"
                id="booking-name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className="w-full"
                placeholder="Enter your full name"
                data-testid="input-booking-name"
              />
              {formErrors.name && (
                <div className="text-destructive text-sm mt-1" data-testid="error-booking-name">
                  {formErrors.name}
                </div>
              )}
            </div>

            <div>
              <Label htmlFor="booking-email" className="block text-sm font-medium text-foreground mb-2">
                Email Address
              </Label>
              <Input
                type="email"
                id="booking-email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="w-full"
                placeholder="Enter your email"
                data-testid="input-booking-email"
              />
              {formErrors.email && (
                <div className="text-destructive text-sm mt-1" data-testid="error-booking-email">
                  {formErrors.email}
                </div>
              )}
            </div>
          </div>

          <div>
            <Label htmlFor="booking-phone" className="block text-sm font-medium text-foreground mb-2">
              Phone Number
            </Label>
            <Input
              type="tel"
              id="booking-phone"
              value={formData.phone}
              onChange={(e) => handleInputChange("phone", e.target.value)}
              className="w-full"
              placeholder="Enter your phone number"
              data-testid="input-booking-phone"
            />
            {formErrors.phone && (
              <div className="text-destructive text-sm mt-1" data-testid="error-booking-phone">
                {formErrors.phone}
              </div>
            )}
          </div>

          <div>
            <Label className="block text-sm font-medium text-foreground mb-2">
              Select Service
            </Label>
            <Select onValueChange={handleServiceChange} data-testid="select-service">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Choose a service" />
              </SelectTrigger>
              <SelectContent>
                {services.map((service) => (
                  <SelectItem key={service.id} value={service.id}>
                    <div className="flex justify-between items-center w-full">
                      <span>{service.name}</span>
                      <span className="text-muted-foreground ml-4">${service.price}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {formErrors.service && (
              <div className="text-destructive text-sm mt-1" data-testid="error-service">
                {formErrors.service}
              </div>
            )}
          </div>

          {selectedService && (
            <div className="bg-muted/50 p-4 rounded-lg border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-foreground">{selectedService.name}</h4>
                  <p className="text-sm text-muted-foreground">Duration: {selectedService.duration}</p>
                </div>
                <div className="flex items-center text-lg font-semibold text-primary">
                  <DollarSign size={16} />
                  {selectedService.price}
                </div>
              </div>
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label className="block text-sm font-medium text-foreground mb-2">
                Booking Date
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !formData.bookingDate && "text-muted-foreground"
                    )}
                    data-testid="button-date-picker"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.bookingDate ? (
                      format(formData.bookingDate, "PPP")
                    ) : (
                      <span>Pick a date</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={formData.bookingDate}
                    onSelect={(date) => handleInputChange("bookingDate", date)}
                    disabled={(date) => date < new Date()}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              {formErrors.bookingDate && (
                <div className="text-destructive text-sm mt-1" data-testid="error-booking-date">
                  {formErrors.bookingDate}
                </div>
              )}
            </div>

            <div>
              <Label className="block text-sm font-medium text-foreground mb-2">
                Time Slot
              </Label>
              <Select onValueChange={(value) => handleInputChange("timeSlot", value)} data-testid="select-time-slot">
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Choose time slot" />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map((slot) => (
                    <SelectItem key={slot} value={slot}>
                      <div className="flex items-center">
                        <Clock size={14} className="mr-2" />
                        {slot}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {formErrors.timeSlot && (
                <div className="text-destructive text-sm mt-1" data-testid="error-time-slot">
                  {formErrors.timeSlot}
                </div>
              )}
            </div>
          </div>

          <Button
            type="submit"
            disabled={createBooking.isPending || !selectedService}
            className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
            data-testid="button-book-now"
          >
            {createBooking.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : selectedService ? (
              `Book Now - $${selectedService.price}`
            ) : (
              "Select a Service to Continue"
            )}
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            You will be redirected to a secure payment page to complete your booking.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}