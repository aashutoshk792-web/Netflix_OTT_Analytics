import { createContext } from "react";
import type { AuthContextValue } from "./auth.types";

export const AuthContext = createContext<AuthContextValue>({
    user: null,
    tokens: null,
    isAuthenticated: false,
    isLoading: true,
    login: () => {},
    logout: () => {},
});