export type UserRole =
    | "ADMIN"
    | "ANALYST"
    | "USER";

export type UserStatus =
    | "ACTIVE"
    | "INACTIVE"
    | "SUSPENDED";

export interface UserProfile {
    id: number;

    firstName: string;

    lastName: string;

    email: string;

    role: UserRole;

    status: UserStatus;

    avatarUrl?: string;

    phoneNumber?: string;

    lastLoginAt?: string;

    createdAt?: string;

    updatedAt?: string;
}

export interface UserPreferences {
    language: string;

    timezone: string;

    theme: "light" | "dark";

    notificationsEnabled: boolean;
}

export interface UserSession {
    accessToken: string;

    refreshToken: string;

    expiresAt: string;
}

export interface AuthenticatedUser {
    profile: UserProfile;

    preferences: UserPreferences;

    session: UserSession;
}

export interface UserSummary {
    id: number;

    fullName: string;

    email: string;

    role: UserRole;

    status: UserStatus;
}