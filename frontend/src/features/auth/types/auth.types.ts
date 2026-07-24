export type UserRole = "USER" | "ADMIN";

export interface AuthUser {
    id: number;
    name: string;
    email: string;
    role: UserRole;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface AuthTokens {
    accessToken: string;
    refreshToken: string;
    tokenType: string;
    expiresIn: number;
}

export interface LoginResponse {
    user: AuthUser;
    tokens: AuthTokens;
}

export interface ApiErrorResponse {
    message: string;
    statusCode: number;
}

export interface AuthState {
    user: AuthUser | null;
    tokens: AuthTokens | null;
    isAuthenticated: boolean;
    isLoading: boolean;
}

export interface AuthContextValue {
    user: AuthUser | null;
    tokens: AuthTokens | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (
    request: LoginRequest,
) => Promise<void>;

logout: () => Promise<void>;
}