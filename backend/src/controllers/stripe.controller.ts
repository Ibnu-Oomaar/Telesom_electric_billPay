import Stripe from "stripe";
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { authrequest } from "../types/request";
const prisma = new PrismaClient();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);

export const createPaymentIntent = async (req: authrequest, res: Response) => {
  try {
    const { amount, billId }: {amount: string, billId: string} = req.body;

    if (isNaN(Number(amount)) || Number(amount) <= 0) {
      res.status(400).json({ 
        isSuccess: false, 
        Message: "Amount must be a valid digit & you can't pay with $0" 
      });

      return;
    }

    const user = await prisma.users.findFirst({
      where: { 
        id: req.user_id 
      },
      include: { 
        balance: true 
      },
    });
    if (!user) { 
      res.status(404).json({ 
        isSuccess: false,
        Message: "User not found!" 
      });

      return;
    }

    const bill = await prisma.bill.findUnique({
      where: { 
        id: billId 
      },
      include: {
         payments: true 
      },
    });

    if (!bill) { 
      res.status(404).json({ 
        isSuccess: false, 
        Message: "Bill not found!" });

      return;
    }

    if(bill.status === "Paid") {
      res.status(404).json({
        isSuccess: false,
        Message: "This bill is already paid"
      });

      return;
    }

    const totalPaid = bill.payments.reduce((sum, p) => sum + p.amount, 0);
    if (totalPaid + Number(amount) > bill.amount) {
      res.status(400).json({
        isSuccess: false,
        Message: `Payment exceeds bill amount. Remaining to pay: $${bill.amount - totalPaid}`,
      });

      return;
    }

    if (!user.stripeCustomerId) {
      res.status(400).json({ 
        isSuccess: false, 
        Message: "User has no Stripe customer" 
      });

      return;
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Number(amount) * 100,
      currency: "usd",
      customer: user.stripeCustomerId,
      payment_method_types: ["card"],
      metadata: {billId: bill.id.toString()},
    });

    res.status(200).json({
      isSuccess: true,
      Message: "PaymentIntent created. Complete payment in frontend",
      clientSecret: paymentIntent.client_secret
    });
    
  } catch (error) {
    console.log(error);
    res.status(500).json({ 
        isSuccess: false,
        Message: "Opps! Something went wrong with the server!" 
    });
  }
};
