import { Router } from "express";
import { createPaymentIntent } from "../controllers/stripe.controller";
import { authentication } from "../validation/authentication";

const stripeRouter = Router();

stripeRouter.post("/create-payment-intent", authentication, createPaymentIntent);

export default stripeRouter;
