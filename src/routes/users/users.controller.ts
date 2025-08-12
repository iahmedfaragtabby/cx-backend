import { Request, Response } from "express";
import { listUsers, getUserById, createUser, updateUser, deleteUser, checkEmailExists } from "./users.sql";
import { httpError } from "../../middlewares/error";
import { sendSuccess } from "../../utils/responses";
import { isValidEmail, isValidName, isValidId, sanitizeString } from "../../utils/validation";
import { CreateUserInput, UpdateUserInput } from "../../types";

// ✅ GET ALL USERS - Simple function to fetch all users
export const getUsers = async (_req: Request, res: Response) => {
    try {
        const users = await listUsers();
        return sendSuccess(res, "Users fetched successfully", users);
    } catch (error) {
        console.error("Error fetching users:", error);
        throw httpError(500, "Failed to fetch users");
    }
};

// ✅ GET ONE USER - Simple function to fetch a single user
export const getUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        // Basic validation
        if (!isValidId(id)) {
            throw httpError(400, "Valid user ID is required");
        }

        const user = await getUserById(id);

        if (!user) {
            throw httpError(404, "User not found");
        }

        return sendSuccess(res, "User fetched successfully", user);
    } catch (error) {
        if (error instanceof Error && "status" in error) {
            throw error; // Re-throw HTTP errors
        }
        console.error("Error fetching user:", error);
        throw httpError(500, "Failed to fetch user");
    }
};

// ✅ CREATE USER - Simple function to create a new user
export const postUser = async (req: Request, res: Response) => {
    try {
        const { name, email }: CreateUserInput = req.body;

        // Basic validation
        if (!name || !email) {
            throw httpError(400, "Name and email are required");
        }

        const cleanName = sanitizeString(name);
        const cleanEmail = sanitizeString(email);

        if (!isValidName(cleanName)) {
            throw httpError(400, "Name must be between 2 and 50 characters long");
        }

        if (!isValidEmail(cleanEmail)) {
            throw httpError(400, "Please provide a valid email address");
        }

        // Check if email already exists
        const emailExists = await checkEmailExists(cleanEmail);
        if (emailExists) {
            throw httpError(400, "A user with this email already exists");
        }

        const user = await createUser(cleanName, cleanEmail);

        return sendSuccess(res, "User created successfully", user, 201);
    } catch (error) {
        if (error instanceof Error && "status" in error) {
            throw error; // Re-throw HTTP errors
        }
        console.error("Error creating user:", error);
        throw httpError(500, "Failed to create user");
    }
};

// ✅ UPDATE USER - Simple function to update user details
export const putUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { name, email }: UpdateUserInput = req.body;

        // Basic validation
        if (!isValidId(id)) {
            throw httpError(400, "Valid user ID is required");
        }

        if (!name || !email) {
            throw httpError(400, "Name and email are required");
        }

        const cleanName = sanitizeString(name);
        const cleanEmail = sanitizeString(email);

        if (!isValidName(cleanName)) {
            throw httpError(400, "Name must be between 2 and 50 characters long");
        }

        if (!isValidEmail(cleanEmail)) {
            throw httpError(400, "Please provide a valid email address");
        }

        // Check if email already exists (excluding current user)
        const emailExists = await checkEmailExists(cleanEmail, id);
        if (emailExists) {
            throw httpError(400, "A user with this email already exists");
        }

        const user = await updateUser(id, cleanName, cleanEmail);

        if (!user) {
            throw httpError(404, "User not found");
        }

        return sendSuccess(res, "User updated successfully", user);
    } catch (error) {
        if (error instanceof Error && "status" in error) {
            throw error; // Re-throw HTTP errors
        }
        console.error("Error updating user:", error);
        throw httpError(500, "Failed to update user");
    }
};

// ✅ DELETE USER - Simple function to delete a user
export const removeUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        // Basic validation
        if (!isValidId(id)) {
            throw httpError(400, "Valid user ID is required");
        }

        const count = await deleteUser(id);

        if (!count) {
            throw httpError(404, "User not found");
        }

        return sendSuccess(res, "User deleted successfully");
    } catch (error) {
        if (error instanceof Error && "status" in error) {
            throw error; // Re-throw HTTP errors
        }
        console.error("Error deleting user:", error);
        throw httpError(500, "Failed to delete user");
    }
};
