import axios, {
    AxiosError,
    type AxiosInstance,
    type AxiosResponse,
} from "axios";

import dashboardApi, {
    type RevenueTrend,
} from "../../../services/api/dashboard.api";

import type {
    DashboardFilters,
    DashboardResponse,
} from "../types/dashboard.types";

const apiClient: AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: 15000,
    headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
    },
    withCredentials: true,
});

const DASHBOARD_ENDPOINTS = {
    DASHBOARD: "/analytics/dashboard-summary",
} as const;

apiClient.interceptors.response.use(
    (response: AxiosResponse) => response,
    async (error: AxiosError) => {
        if (error.response?.status === 401) {
            // Future:
            // Refresh JWT Token
            // Logout User
            // Redirect to Login
        }

        return Promise.reject(error);
    },
);

class DashboardService {
    async getDashboard(
        filters?: DashboardFilters,
    ): Promise<DashboardResponse> {
        try {
            const response =
                await apiClient.get<DashboardResponse>(
                    DASHBOARD_ENDPOINTS.DASHBOARD,
                    {
                        params: filters,
                    },
                );

            return response.data;
        } catch (error: unknown) {
            if (error instanceof AxiosError) {
                throw new Error(
                    error.response?.data?.message ??
                        "Failed to fetch dashboard data.",
                    {
                        cause: error,
                    },
                );
            }

            throw new Error(
                "Unexpected error occurred while loading dashboard.",
                {
                    cause: error,
                },
            );
        }
    }

    async getRevenueTrend(): Promise<RevenueTrend[]> {
        return dashboardApi.getRevenueTrend();
    }
}

const dashboardService = new DashboardService();

export default dashboardService;

export { apiClient };