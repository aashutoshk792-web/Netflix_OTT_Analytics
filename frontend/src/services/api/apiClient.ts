import axios from "axios";
import type {
    AxiosError,
    AxiosInstance,
    AxiosResponse,
    InternalAxiosRequestConfig,
} from "axios";

import API_CONFIG from "../../config/api";

import { authStorage } from "../../auth/authStorage";

const apiClient: AxiosInstance = axios.create({
    baseURL: API_CONFIG.baseURL,
    timeout: API_CONFIG.timeout,
    headers: API_CONFIG.headers,
});

console.log("API Base URL:", API_CONFIG.baseURL);

apiClient.interceptors.request.use(
    (
        config: InternalAxiosRequestConfig,
    ): InternalAxiosRequestConfig => {
        const tokens = authStorage.getTokens();

        if (tokens) {
            config.headers.Authorization =
                `Bearer ${tokens.accessToken}`;
        }

        return config;
    },
    (error: AxiosError) => Promise.reject(error),
);

apiClient.interceptors.response.use(
    (response: AxiosResponse) => response,

    async (error: AxiosError) => {
        return Promise.reject(error);
    },
);

export { apiClient };

export default apiClient;