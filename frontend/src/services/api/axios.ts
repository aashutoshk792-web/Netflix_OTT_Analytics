import axios from "axios";

const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL ??
    "http://127.0.0.1:8000/api/v1";

export const axiosInstance = axios.create({
    baseURL: API_BASE_URL,
    timeout: 30000,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
    },
});

axiosInstance.defaults.validateStatus = (status) =>
    status >= 200 && status < 300;

axiosInstance.defaults.maxRedirects = 5;

export default axiosInstance;