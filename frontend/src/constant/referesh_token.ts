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

        let loginData = JSON.parse(localStorage.getItem("loginData") || "null");
        let registerData = JSON.parse(localStorage.getItem("registerData") || "null");

        if (loginData) {
          loginData.token = newToken;
          localStorage.setItem("loginData", JSON.stringify(loginData));
        }

        if (registerData) {
          registerData.token = newToken;
          localStorage.setItem("registerData", JSON.stringify(registerData));
        }

        axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${newToken}`;
        originalRequest.headers["Authorization"] = `Bearer ${newToken}`;

        return axiosInstance(originalRequest);
      } catch (refreshError: any) {
        if (refreshError.response?.status === 403 || refreshError.response?.status === 500) {
          localStorage.clear();
          delete axiosInstance.defaults.headers.common["Authorization"];
          window.location.href = "/auth/sign_in";
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);


export default axiosInstance;
