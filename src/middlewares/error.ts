import { Request, Response, NextFunction, RequestHandler } from "express";

/** Shape of our simple HTTP error */
export type HttpError = {
    name: "HttpError";
    status: number;
    message: string;
};

/** Create a simple HTTP error (use: throw httpError(404, "Not found")) */
export function httpError(status: number, message: string): HttpError {
    return { name: "HttpError", status, message };
}

/** Narrow unknown errors to our HttpError */
export function isHttpError(err: unknown): err is HttpError {
    if (!err || typeof err !== "object") return false;
    const e = err as Partial<HttpError>;
    return e.name === "HttpError" && typeof e.status === "number" && typeof e.message === "string";
}

/** Wrap async controllers so thrown errors go to the error handler */
export function asyncHandler(fn: (req: Request, res: Response, next: NextFunction) => Promise<any>): RequestHandler {
    return async (req, res, next) => {
        try {
            await fn(req, res, next);
        } catch (err) {
            next(err);
        }
    };
}

/** Global error middleware — returns a unified JSON shape */
export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
    // Known app-level errors
    if (isHttpError(err)) {
        return res.status(err.status).json({ success: false, message: err.message });
    }

    // Database errors (Postgres)
    const e = err as any;
    if (e?.code === "23505") {
        // unique_violation
        return res.status(409).json({
            success: false,
            message: "Email already exists",
            error: e.detail,
        });
    }

    // Fallback
    console.error(e);
    return res.status(500).json({ success: false, message: "Internal server error" });
}
