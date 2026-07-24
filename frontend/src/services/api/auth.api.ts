import axiosInstance from "./axios";

import type {
    AuthTokens,
    LoginRequest,
    LoginResponse,
    User,
} from "../../auth";

export const authApi = {
    async login(
        payload: LoginRequest,
    ): Promise<LoginResponse> {
        const { data } =
            await axiosInstance.post<LoginResponse>(
                "/auth/login",
                payload,
            );

        return data;
    },

    async logout(): Promise<void> {
        await axiosInstance.post("/auth/logout");
    },

    async getCurrentUser(): Promise<User> {
        const { data } =
            await axiosInstance.get<User>("/auth/me");

        return data;
    },

    async refreshToken(): Promise<AuthTokens> {
        const { data } =
            await axiosInstance.post<AuthTokens>(
                "/auth/refresh",
            );

        return data;
    },
};

export default authApi;