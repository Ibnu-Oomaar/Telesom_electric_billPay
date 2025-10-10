import { loadStripe } from "@stripe/stripe-js";

export const BASE_API_URL = "http://localhost:2110/api"
export const CLIENT_ID = "491083608919-gs96l33a4rup4l3usjp3rvknic4bhk0b.apps.googleusercontent.com";
export const stripePromise = loadStripe("pk_test_51RsiqOG7Qkojj5UMg2oHvvU9ck72B2Inp3rGCHbgH4K3ZL4mGeJ7FTvbLsrahl3sjsTFAJf8sKZTnwgMnXm7Pa8O00rtO2AICb");
export const COMPANY_NAME = "TelesomPay"
export const DEFAULT_ERROR_MESSAGE = "Opps! Something went wrong with the server!"