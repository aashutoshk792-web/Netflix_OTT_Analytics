import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import authService from "../services/authService";
import { authStorage } from "../../../auth/authStorage";

import type {
    LoginRequest,
    LoginResponse,
} from "../types/auth.types";

import { ROUTE_PATHS } from "../../../routes/routePaths";

export interface UseLoginOptions {
    redirectTo?: string;
}

export const useLogin = (
    options?: UseLoginOptions,
) => {
    const queryClient = useQueryClient();

    const navigate = useNavigate();

    return useMutation<LoginResponse, Error, LoginRequest>({
        mutationFn: (credentials) =>
            authService.login(credentials),

        onSuccess: async (data) => {
            authStorage.saveTokens(data.tokens);

            await queryClient.invalidateQueries({
                queryKey: ["auth"],
            });

            navigate(
                options?.redirectTo ??
                    ROUTE_PATHS.DASHBOARD.HOME,
                {
                    replace: true,
                },
            );
        },

        onError: (error) => {
            console.error(
                "Authentication failed:",
                error.message,
            );
        },
    });
};

export default useLogin;