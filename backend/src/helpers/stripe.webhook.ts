import express, { Request, Response, Router } from "express";
import Stripe from "stripe";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

const stripeWebhook = Router();

stripeWebhook.post("/webhook", express.raw({ type: "application/json" }), async (req: Request, res: Response) => {
  const sig = req.headers["stripe-signature"];
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig!, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err: any) {
    console.error("Webhook signature verification failed.", err.message);
    res.status(400).send(`Webhook Error: ${err.message}`);

    return;
  }

  if (event.type === "payment_intent.succeeded") {
    const paymentIntent = event.data.object as Stripe.PaymentIntent;
    const customerId = paymentIntent.customer as string;

    const user = await prisma.users.findUnique({ where: { stripeCustomerId: customerId } });
    if (!user) {
      res.json({ 
        received: true 
      });

      return;
    };

    const billId = paymentIntent.metadata.billId; 
    if (!billId) {
      res.json({ 
        received: true
      });

      return;
    };

    const bill = await prisma.bill.findUnique({
      where: { id: billId },
      include: { payments: true },
    });
    if (!bill) {
      res.json({ received: true });

      return;
    };

    await prisma.payment.create({
      data: {
        billId: bill.id,
        userId: user.id,
        amount: paymentIntent.amount / 100,
        method: "Stripe",
        reference: paymentIntent.id,
      },
    });

    const totalPaid = bill.payments.reduce((sum, p) => sum + p.amount, 0) + paymentIntent.amount / 100;
    await prisma.bill.update({
      where: { id: bill.id },
      data: {
        status: totalPaid >= bill.amount ? "Paid" : "PartiallyPaid",
        paidDate: new Date(),
      },
    });
  }

  res.json({ received: true });
});

export default stripeWebhook;
