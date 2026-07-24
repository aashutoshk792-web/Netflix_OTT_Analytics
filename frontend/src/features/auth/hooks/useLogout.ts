import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import authService from "../services/authService";
import { authStorage } from "../../../auth/authStorage";
import { ROUTE_PATHS } from "../../../routes/routePaths";

export const useLogout = () => {
    const queryClient = useQueryClient();

    const navigate = useNavigate();

    return useMutation({
        mutationFn: () => authService.logout(),

        onSuccess: async () => {
            authStorage.clearTokens();

            queryClient.clear();

            navigate(
                ROUTE_PATHS.AUTH.LOGIN,
                {
                    replace: true,
                },
            );
        },

        onError: (error) => {
            console.error(
                "Logout failed:",
                error,
            );
        },
    });
};

export default useLogout;