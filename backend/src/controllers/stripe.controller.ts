import Stripe from "stripe";
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-07-30.basil",
});

export const createPaymentIntent = async (req: Request, res: Response) => {
  try {
    const { amount, userId } = req.body;

    const user = await prisma.users.findUnique({
        where: { 
            id: userId 
        },
    });

    if (!user?.stripeCustomerId) {
        res.status(400).json({
            isSuccess: false, 
            Message: "User has no stripe customer" 
        });

        return;
    }

    const paymentIntent = await stripe.paymentIntents.create({
        amount: amount * 100,
        currency: "usd",
        customer: user.stripeCustomerId!,
        payment_method_types: ["card"],
    });

    res.status(200).json({ 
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
