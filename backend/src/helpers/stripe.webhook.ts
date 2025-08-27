import express, { Request, Response, Router } from "express";
import Stripe from "stripe";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-07-30.basil",
});

const stripeWebhook = Router();

stripeWebhook.post("/webhook", express.raw({ type: "application/json" }), async (req: Request, res: Response) => {
    const sig = req.headers["stripe-signature"];
    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        sig!,
        process.env.STRIPE_WEBHOOK_SECRET!
      );
    } catch (err: any) {
      console.error("Webhook signature verification failed.", err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    if (event.type === "payment_intent.succeeded") {
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      const customerId = paymentIntent.customer as string;

      const user = await prisma.users.findUnique({
        where: { 
            stripeCustomerId: customerId
        },
      });

      if (user) {
        await prisma.balance.update({
          where: { user_id: user.id },
          data: {
            credit_balance: {
              increment: paymentIntent.amount / 100,
            },
          },
        });
      }
    }

    res.json({ received: true });
  }
);

export default stripeWebhook;
