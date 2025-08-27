import { RouterProvider } from "react-router-dom"
import router from "./router"
import axiosInstance from "./constant/referesh_token";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";

const loginData = localStorage.getItem("loginData");
const registerData = localStorage.getItem("registerData");
if (loginData) {
  const logintoken = JSON.parse(loginData).token;
  if (logintoken) {
    axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${logintoken}`;
  }
}
if (registerData) {
  const registertoken = JSON.parse(registerData).token;
  if (registertoken) {
    axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${registertoken}`;
  }
}

const stripePromise = loadStripe("pk_test_51RsiqOG7Qkojj5UMg2oHvvU9ck72B2Inp3rGCHbgH4K3ZL4mGeJ7FTvbLsrahl3sjsTFAJf8sKZTnwgMnXm7Pa8O00rtO2AICb");

function App() {
  return (
    <Elements stripe={stripePromise}>
    <RouterProvider router={router} />
    </Elements>
  )
}

export default App