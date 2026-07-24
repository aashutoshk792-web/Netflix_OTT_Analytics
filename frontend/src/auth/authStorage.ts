import type { AuthTokens } from "./auth.types";

const ACCESS_TOKEN_KEY = "netflix_access_token";
const REFRESH_TOKEN_KEY = "netflix_refresh_token";

export const authStorage = {
    saveTokens(tokens: AuthTokens): void {
        localStorage.setItem(
            ACCESS_TOKEN_KEY,
            tokens.accessToken,
        );

        localStorage.setItem(
            REFRESH_TOKEN_KEY,
            tokens.refreshToken,
        );
    },

    getTokens(): AuthTokens | null {
        const accessToken = localStorage.getItem(
            ACCESS_TOKEN_KEY,
        );

        const refreshToken = localStorage.getItem(
            REFRESH_TOKEN_KEY,
        );

        if (!accessToken || !refreshToken) {
            return null;
        }

        return {
            accessToken,
            refreshToken,
        };
    },

    clearTokens(): void {
        localStorage.removeItem(ACCESS_TOKEN_KEY);
        localStorage.removeItem(REFRESH_TOKEN_KEY);
    },

    hasTokens(): boolean {
        return this.getTokens() !== null;
    },

    isAuthenticated(): boolean {
        return this.hasTokens();
    },
} as const;