import type {
    AxiosError,
    AxiosResponse,
    InternalAxiosRequestConfig,
} from "axios";

import { authStorage } from "../../auth";
import axiosInstance from "./axios";

export const setupInterceptors = (): void => {
    axiosInstance.interceptors.request.use(
        (config: InternalAxiosRequestConfig) => {
            const tokens = authStorage.getTokens();

            if (tokens?.accessToken) {
                config.headers.Authorization = `Bearer ${tokens.accessToken}`;
            }

            return config;
        },
        (error: AxiosError) => Promise.reject(error),
    );

    axiosInstance.interceptors.response.use(
        (response: AxiosResponse) => response,
        (error: AxiosError) => {
            if (error.response?.status === 401) {
                authStorage.clearTokens();

                // Future:
                // - Refresh token flow
                // - Redirect to login
                // - Clear auth context
            }

            return Promise.reject(error);
        },
    );
};

export default setupInterceptors;