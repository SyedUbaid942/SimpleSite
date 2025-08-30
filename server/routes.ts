import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSubmissionSchema, insertBookingSchema } from "@shared/schema";
import { z } from "zod";
import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-08-27.basil",
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      const submission = await storage.createContactSubmission(validatedData);
      res.json({ success: true, id: submission.id });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid form data", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Failed to submit contact form" 
        });
      }
    }
  });

  // Get contact submissions (for admin purposes)
  app.get("/api/contact", async (req, res) => {
    try {
      const submissions = await storage.getContactSubmissions();
      res.json(submissions);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to retrieve contact submissions" 
      });
    }
  });

  // Create booking with payment intent
  app.post("/api/booking", async (req, res) => {
    try {
      const validatedData = insertBookingSchema.parse(req.body);
      
      // Create payment intent with Stripe
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(parseFloat(validatedData.amount) * 100), // Convert to cents
        currency: "usd",
        metadata: {
          service: validatedData.service,
          customerName: validatedData.name,
          customerEmail: validatedData.email,
          bookingDate: validatedData.bookingDate.toISOString(),
          timeSlot: validatedData.timeSlot,
        },
      });

      // Create booking in storage
      const booking = await storage.createBooking(validatedData);
      
      // Update booking with payment intent ID
      await storage.updateBookingPaymentStatus(
        booking.id, 
        paymentIntent.id, 
        "pending"
      );

      res.json({ 
        success: true, 
        bookingId: booking.id,
        clientSecret: paymentIntent.client_secret 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid booking data", 
          errors: error.errors 
        });
      } else {
        console.error("Booking creation error:", error);
        res.status(500).json({ 
          success: false, 
          message: "Failed to create booking" 
        });
      }
    }
  });

  // Get bookings (for admin purposes)
  app.get("/api/bookings", async (req, res) => {
    try {
      const bookings = await storage.getBookings();
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to retrieve bookings" 
      });
    }
  });

  // Update booking payment status
  app.post("/api/booking/:id/payment-status", async (req, res) => {
    try {
      const { id } = req.params;
      const { paymentIntentId, status } = req.body;
      
      const updatedBooking = await storage.updateBookingPaymentStatus(id, paymentIntentId, status);
      
      if (!updatedBooking) {
        return res.status(404).json({ 
          success: false, 
          message: "Booking not found" 
        });
      }

      res.json({ success: true, booking: updatedBooking });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to update payment status" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
