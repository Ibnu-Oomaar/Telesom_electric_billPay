import { RouterProvider } from "react-router-dom"
import router from "./router"
import axiosInstance from "./constant/referesh_token";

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

function App() {
  return (
    <RouterProvider router={router} />
  )
}

export default App