import axios from "axios";
import { BASE_API_URL } from ".";

const axiosInstance = axios.create({
  baseURL: BASE_API_URL,
  withCredentials: true, 
});

axiosInstance.interceptors.response.use( response => response, async (error) => {

    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry && !originalRequest.url.includes("/users/refresh-token")) {
      
      originalRequest._retry = true;

      try {
        const response = await axiosInstance.post("/users/refresh-token");
        const newToken = response.data.accessToken;

        const loginData = JSON.parse(localStorage.getItem("loginData") || "{}");
        const registerData = JSON.parse(localStorage.getItem("registerData") || "{}");
        loginData.token = newToken;
        registerData.token = newToken;
        localStorage.setItem("loginData", JSON.stringify(loginData));
        localStorage.setItem("registerData", JSON.stringify(registerData));

        axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${newToken}`;
        originalRequest.headers["Authorization"] = `Bearer ${newToken}`;

        return axiosInstance(originalRequest);
      } catch (refreshError) {
        console.error("Refresh token failed:", refreshError);
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);


export default axiosInstance;
