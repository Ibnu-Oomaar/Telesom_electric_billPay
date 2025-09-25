import { Router } from "express";
import { createPaymentIntent } from "../controllers/stripe.controller";
import { authentication } from "../validation/authentication";
import { apiLimiter } from "../validation/rate.limit";

const stripeRouter = Router();

stripeRouter.post("/create-payment-intent", apiLimiter, authentication, createPaymentIntent);

export default stripeRouter;
