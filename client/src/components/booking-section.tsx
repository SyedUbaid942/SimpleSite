import { useState } from "react";
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import BookingForm from "./booking-form";
import PaymentForm from "./payment-form";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Calendar, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";

// Make sure to call `loadStripe` outside of a component's render to avoid
// recreating the `Stripe` object on every render.
if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

type BookingStep = "form" | "payment" | "success";

export default function BookingSection() {
  const [currentStep, setCurrentStep] = useState<BookingStep>("form");
  const [clientSecret, setClientSecret] = useState("");
  const [bookingId, setBookingId] = useState("");

  const handleBookingCreated = (secret: string, id: string) => {
    setClientSecret(secret);
    setBookingId(id);
    setCurrentStep("payment");
  };

  const handlePaymentSuccess = () => {
    setCurrentStep("success");
  };

  const handleStartNew = () => {
    setCurrentStep("form");
    setClientSecret("");
    setBookingId("");
  };

  const services = [
    {
      title: "Business Consultation",
      description: "Get expert advice on business strategy and growth",
      price: "$150",
      duration: "1 hour",
      features: ["Strategic planning", "Market analysis", "Growth recommendations"]
    },
    {
      title: "Web Development",
      description: "Custom website and web application development",
      price: "$500+",
      duration: "Project-based",
      features: ["Responsive design", "Modern frameworks", "SEO optimization"]
    },
    {
      title: "Digital Marketing",
      description: "Comprehensive digital marketing strategy and execution",
      price: "$300",
      duration: "2 hours",
      features: ["Social media strategy", "Content planning", "Analytics setup"]
    },
  ];

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center space-x-4 mb-8">
      <div className={`flex items-center space-x-2 ${currentStep === "form" ? "text-primary" : "text-muted-foreground"}`}>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep === "form" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
          <Calendar size={16} />
        </div>
        <span className="font-medium">Booking Details</span>
      </div>
      
      <div className={`w-8 h-0.5 ${currentStep !== "form" ? "bg-primary" : "bg-muted"}`}></div>
      
      <div className={`flex items-center space-x-2 ${currentStep === "payment" ? "text-primary" : "text-muted-foreground"}`}>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep === "payment" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
          <CreditCard size={16} />
        </div>
        <span className="font-medium">Payment</span>
      </div>
      
      <div className={`w-8 h-0.5 ${currentStep === "success" ? "bg-primary" : "bg-muted"}`}></div>
      
      <div className={`flex items-center space-x-2 ${currentStep === "success" ? "text-primary" : "text-muted-foreground"}`}>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep === "success" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
          <CheckCircle size={16} />
        </div>
        <span className="font-medium">Confirmation</span>
      </div>
    </div>
  );

  return (
    <section id="booking" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Book Your Service
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to get started? Choose from our range of professional services and secure your preferred time slot.
          </p>
        </div>

        {currentStep === "form" && (
          <>
            {/* Services Overview */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {services.map((service, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow duration-200" data-testid={`service-card-${index}`}>
                  <CardContent className="p-0">
                    <div className="text-center">
                      <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                      <p className="text-muted-foreground mb-4">{service.description}</p>
                      <div className="text-2xl font-bold text-primary mb-2">{service.price}</div>
                      <div className="text-sm text-muted-foreground mb-4">{service.duration}</div>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex}>• {feature}</li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {renderStepIndicator()}
            <BookingForm onBookingCreated={handleBookingCreated} />
          </>
        )}

        {currentStep === "payment" && clientSecret && (
          <>
            {renderStepIndicator()}
            <Elements stripe={stripePromise} options={{ clientSecret }}>
              <PaymentForm onBack={() => setCurrentStep("form")} onPaymentSuccess={handlePaymentSuccess} />
            </Elements>
          </>
        )}

        {currentStep === "success" && (
          <>
            {renderStepIndicator()}
            <Card className="max-w-2xl mx-auto text-center shadow-lg border border-border">
              <CardContent className="p-8">
                <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-foreground mb-4">Booking Confirmed!</h3>
                <p className="text-muted-foreground mb-6">
                  Thank you for your booking. You'll receive a confirmation email with all the details shortly.
                </p>
                <p className="text-sm text-muted-foreground mb-6">
                  Booking ID: <span className="font-mono text-foreground" data-testid="booking-id">{bookingId}</span>
                </p>
                <Button
                  onClick={handleStartNew}
                  variant="outline"
                  className="mx-auto"
                  data-testid="button-new-booking"
                >
                  Make Another Booking
                </Button>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </section>
  );
}