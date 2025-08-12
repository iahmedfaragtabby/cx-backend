import { query } from "../../db";
import { User } from "../../types";

// ✅ GET ALL USERS - Simple function to get all users
export async function listUsers(): Promise<User[]> {
    const { rows } = await query<User>("SELECT id, name, email, created_at FROM users ORDER BY id DESC");
    return rows;
}

// ✅ GET ONE USER - Simple function to get a single user by ID
export async function getUserById(id: string): Promise<User | null> {
    const { rows } = await query<User>("SELECT id, name, email, created_at FROM users WHERE id = $1", [id]);
    return rows[0] || null;
}

// ✅ CREATE USER - Simple function to create a new user
export async function createUser(name: string, email: string): Promise<User> {
    const { rows } = await query<User>("INSERT INTO users (name, email) VALUES ($1, $2) RETURNING id, name, email, created_at", [name, email]);
    return rows[0];
}

// ✅ UPDATE USER - Simple function to update user details
export async function updateUser(id: string, name: string, email: string): Promise<User | null> {
    const { rows } = await query<User>("UPDATE users SET name = $2, email = $3 WHERE id = $1 RETURNING id, name, email, created_at", [id, name, email]);
    return rows[0] || null;
}

// ✅ DELETE USER - Simple function to delete a user
export async function deleteUser(id: string): Promise<number> {
    const { rowCount } = await query("DELETE FROM users WHERE id = $1", [id]);
    return rowCount ?? 0;
}

// ✅ CHECK IF EMAIL EXISTS - Helper function to prevent duplicate emails
export async function checkEmailExists(email: string, excludeId?: string): Promise<boolean> {
    let sql = "SELECT 1 FROM users WHERE email = $1";
    const params: any[] = [email];

    if (excludeId) {
        sql += " AND id != $2";
        params.push(excludeId);
    }

    const { rows } = await query(sql, params);
    return rows.length > 0;
}
