import { useMemo } from "react";

import { authStorage } from "../../../auth/authStorage";

export interface AuthSession {
    isAuthenticated: boolean;
    accessToken: string | null;
    refreshToken: string | null;
}

const useAuth = (): AuthSession => {
    const tokens = useMemo(
        () => authStorage.getTokens(),
        [],
    );

    return {
        isAuthenticated: tokens !== null,
        accessToken: tokens?.accessToken ?? null,
        refreshToken: tokens?.refreshToken ?? null,
    };
};

export default useAuth;