import axios, {
    AxiosError,
    type AxiosInstance,
    type AxiosResponse,
} from "axios";

import type {
    LoginRequest,
    LoginResponse,
} from "../types/auth.types";

const authApi: AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: 15000,
    withCredentials: true,
    headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
    },
});

export interface RefreshTokenResponse {
    access_token: string;
    token_type: string;
    expires_in: number;
}

const AUTH_ENDPOINTS = {
    LOGIN: "/auth/login",
    REFRESH: "/auth/refresh",
    LOGOUT: "/auth/logout",
} as const;

class AuthService {
    async login(
        payload: LoginRequest,
    ): Promise<LoginResponse> {
        try {
            const response =
                await authApi.post<LoginResponse>(
                    AUTH_ENDPOINTS.LOGIN,
                    payload,
                );

            return response.data;
        } catch (error: unknown) {
            if (error instanceof AxiosError) {
                throw new Error(
                    error.response?.data?.message ??
                        "Login failed.",
                    {
                        cause: error,
                    },
                );
            }

            throw new Error(
                "Unexpected authentication error.",
                {
                    cause: error,
                },
            );
        }
    }

    async refreshToken(): Promise<RefreshTokenResponse> {
        try {
            const response =
                await authApi.post<RefreshTokenResponse>(
                    AUTH_ENDPOINTS.REFRESH,
                );

            return response.data;
        } catch (error: unknown) {
            if (error instanceof AxiosError) {
                throw new Error(
                    error.response?.data?.message ??
                        "Token refresh failed.",
                    {
                        cause: error,
                    },
                );
            }

            throw new Error(
                "Unexpected refresh token error.",
                {
                    cause: error,
                },
            );
        }
    }

    async logout(): Promise<void> {
        try {
            await authApi.post(
                AUTH_ENDPOINTS.LOGOUT,
            );
        } catch (error: unknown) {
            if (error instanceof AxiosError) {
                throw new Error(
                    error.response?.data?.message ??
                        "Logout failed.",
                    {
                        cause: error,
                    },
                );
            }

            throw new Error(
                "Unexpected logout error.",
                {
                    cause: error,
                },
            );
        }
    }
}

authApi.interceptors.response.use(
    (response: AxiosResponse) => response,
    async (error: AxiosError) => {
        if (error.response?.status === 401) {
            // JWT refresh flow will be implemented
            // after Auth Context and Token Storage.
        }

        return Promise.reject(error);
    },
);

const authService = new AuthService();

export default authService;

export { authApi };