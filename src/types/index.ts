// ✅ SHARED TYPES - Central place for all TypeScript types

export interface User {
    id: number;
    name: string;
    email: string;
    created_at: string;
}

export interface CreateUserInput {
    name: string;
    email: string;
}

export interface UpdateUserInput {
    name: string;
    email: string;
}

export interface ApiResponse<T = any> {
    success: boolean;
    message: string;
    data?: T;
}

export interface ApiError {
    success: false;
    message: string;
    error?: string;
}
