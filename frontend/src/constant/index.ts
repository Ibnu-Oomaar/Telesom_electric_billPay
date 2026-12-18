import { loadStripe } from "@stripe/stripe-js";

export const BASE_API_URL = "http://localhost:3030/api"
export const COMPANY_NAME = "TelesomPay"
export const DEFAULT_ERROR_MESSAGE = "Opps! Something went wrong with the server!"

// Stripe
export const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY ?? "");

// Google OAuth
export const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID ?? "";
