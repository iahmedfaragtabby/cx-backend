import { Response } from "express";
import { ApiResponse, ApiError } from "../types";

// ✅ RESPONSE UTILITIES - Simple functions to send consistent responses

export const sendSuccess = <T>(res: Response, message: string, data?: T, status: number = 200) => {
    const response: ApiResponse<T> = {
        success: true,
        message,
        data,
    };
    return res.status(status).json(response);
};

export const sendError = (res: Response, message: string, status: number = 400, error?: string) => {
    const response: ApiError = {
        success: false,
        message,
        error,
    };
    return res.status(status).json(response);
};
