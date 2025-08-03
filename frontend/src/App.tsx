import { RouterProvider } from "react-router-dom"
import router from "./router"
import axiosInstance from "./constant/referesh_token";

const loginData = localStorage.getItem("loginData");
if (loginData) {
  const token = JSON.parse(loginData).token;
  if (token) {
    axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  }
}

function App() {
  return (
    <RouterProvider router={router} />
  )
}

export default App