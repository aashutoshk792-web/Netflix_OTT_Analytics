import { useQuery } from "@tanstack/react-query";

import usersService from "../services/usersService";

import type {
    UserFilters,
    UsersResponse,
} from "../types/user.types";

export const USERS_QUERY_KEY = [
    "users",
] as const;

export const useUsers = (
    filters?: UserFilters,
) => {
    return useQuery<UsersResponse, Error>({
        queryKey: [...USERS_QUERY_KEY, filters],

        queryFn: () =>
            usersService.getUsers(filters),

        staleTime: 1000 * 60 * 5,

        gcTime: 1000 * 60 * 30,

        retry: 2,

        refetchOnWindowFocus: false,
    });
};

export default useUsers;