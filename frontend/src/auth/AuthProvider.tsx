import {
    memo,
    useCallback,
    useMemo,
    useState,
} from "react";
import type { FC, ReactNode } from "react";

import { AuthContext } from "./AuthContext";
import { authStorage } from "./authStorage";

import type {
    AuthContextValue,
    AuthTokens,
    User,
} from "./auth.types";

interface AuthProviderProps {
    children: ReactNode;
}

const AuthProvider: FC<AuthProviderProps> = ({
    children,
}) => {
    const [user, setUser] =
        useState<User | null>(null);

    const [tokens, setTokens] =
        useState<AuthTokens | null>(() =>
            authStorage.getTokens(),
        );

    const login = useCallback(() => {
        const storedTokens =
            authStorage.getTokens();

        setTokens(storedTokens);
    }, []);

    const logout = useCallback(() => {
        authStorage.clearTokens();

        setTokens(null);
        setUser(null);
    }, []);

    const value = useMemo<AuthContextValue>(
        () => ({
            user,
            tokens,
            isAuthenticated:
                tokens !== null,
            isLoading: false,
            login,
            logout,
        }),
        [
            user,
            tokens,
            login,
            logout,
        ],
    );

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

AuthProvider.displayName = "AuthProvider";

export default memo(AuthProvider);