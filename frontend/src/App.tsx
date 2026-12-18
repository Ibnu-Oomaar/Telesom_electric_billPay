import { RouterProvider } from "react-router-dom"
import router from "./router"
import { Elements } from "@stripe/react-stripe-js";
import { io } from "socket.io-client";
import { useEffect } from "react";
import { toast } from "sonner";
import { stripePromise } from "./constant";

const socket = io("http://localhost:3030", {
  transports: ["websocket"]
});

function App() {

  useEffect(() => {
    socket.on("newMessage", () => {
      toast("New awakening bill reminder message");
    });
    
    return () => {
      socket.off("newMessage");
    };

  }, [])

  return (
    <Elements stripe={stripePromise}>
        <RouterProvider router={router} />
    </Elements>
  )
}

export default App