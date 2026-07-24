import { useContext } from "react";

import { AuthContext } from "./AuthContext";
import type { AuthContextValue } from "./auth.types";

export const useAuth = (): AuthContextValue => {
    const context = useContext(AuthContext);

    if (context === undefined) {
        throw new Error(
            "useAuth must be used within an AuthProvider.",
        );
    }

    return context;
};