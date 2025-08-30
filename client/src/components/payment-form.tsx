import { useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PaymentFormProps {
  onBack: () => void;
  onPaymentSuccess: () => void;
}

export default function PaymentForm({ onBack, onPaymentSuccess }: PaymentFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.origin,
      },
      redirect: "if_required",
    });

    if (error) {
      toast({
        title: "Payment Failed",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Payment Successful",
        description: "Your booking has been confirmed! You'll receive a confirmation email shortly.",
      });
      onPaymentSuccess();
    }
  };

  return (
    <Card className="max-w-2xl mx-auto shadow-lg border border-border">
      <CardHeader>
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="w-8 h-8"
            data-testid="button-back-to-booking"
          >
            <ArrowLeft size={16} />
          </Button>
          <CardTitle className="text-2xl font-bold text-foreground">
            Complete Payment
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6" data-testid="payment-form">
          <PaymentElement />
          
          <Button
            type="submit"
            disabled={!stripe || !elements}
            className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
            data-testid="button-complete-payment"
          >
            {!stripe || !elements ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Loading...
              </>
            ) : (
              "Complete Payment"
            )}
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            Your payment is processed securely by Stripe. We never store your payment information.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}