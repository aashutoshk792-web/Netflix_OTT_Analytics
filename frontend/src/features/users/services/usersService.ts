import axios, { type AxiosInstance } from "axios";

import type {
    User,
    UsersResponse,
    UserFilters,
} from "../types/user.types";

const apiClient: AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: 15000,
    headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
    },
    withCredentials: true,
});

class UsersService {
    async getUsers(
        filters?: UserFilters,
    ): Promise<UsersResponse> {
        const response = await apiClient.get<UsersResponse>(
            "/users",
            {
                params: filters,
            },
        );

        return response.data;
    }

    async updateUser(
        userId: string,
        userData: Partial<User>,
    ): Promise<User> {
        const response = await apiClient.put<User>(
            `/users/${userId}`,
            userData,
        );

        return response.data;
    }

    async createUser(
        userData: Partial<User>,
    ): Promise<User> {
        const response = await apiClient.post<User>(
            "/users",
            userData,
        );

        return response.data;
    }

    async deleteUser(
        userId: string,
    ): Promise<void> {
        await apiClient.delete(
            `/users/${userId}`,
        );
    }
}

const usersService = new UsersService();

export default usersService;