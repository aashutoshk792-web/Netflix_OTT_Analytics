export interface User {
    id: number;
    user_id: string;
    name: string;
    email: string;
    role: string;
    country: string;
    age: number;
    signup_date: string;
    password: string;
    gender: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface UsersResponse {
    items: User[];
    total: number;
    page: number;
    size: number;
    pages: number;
}

export interface UserFilters {
    page?: number;
    size?: number;
    sort_by?: string;
    order?: "asc" | "desc";
    search?: string;
}