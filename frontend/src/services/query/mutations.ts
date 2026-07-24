import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import { authApi } from "../api/auth.api";
import { queryKeys } from "./queryKeys";

export const useLoginMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: authApi.login,

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: queryKeys.auth.currentUser,
            });
        },
    });
};

export const useLogoutMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: authApi.logout,

        onSuccess: async () => {
            queryClient.clear();
        },
    });
};