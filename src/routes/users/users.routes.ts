import { Router } from "express";
import { asyncHandler } from "../../middlewares/error";
import { getUsers, getUser, postUser, putUser, removeUser } from "./users.controller";

const router = Router();

// ✅ COMPLETE CRUD ROUTES - All basic operations for users

// GET /api/users - Get all users
router.get("/", asyncHandler(getUsers));

// GET /api/users/:id - Get single user by ID
router.get("/:id", asyncHandler(getUser));

// POST /api/users - Create new user
router.post("/", asyncHandler(postUser));

// PUT /api/users/:id - Update user by ID
router.put("/:id", asyncHandler(putUser));

// DELETE /api/users/:id - Delete user by ID
router.delete("/:id", asyncHandler(removeUser));

export default router;
