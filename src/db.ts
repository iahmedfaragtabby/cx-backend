import "dotenv/config";
import { Pool, QueryResult, QueryResultRow } from "pg";

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) throw new Error("DATABASE_URL is missing in .env");

const pool = new Pool({
    connectionString: DATABASE_URL,
    ssl: String(process.env.DB_SSL).toLowerCase() === "true" ? { rejectUnauthorized: false } : undefined,
});

export function query<T extends QueryResultRow = any>(text: string, values?: any[]): Promise<QueryResult<T>> {
    return pool.query<T>(text, values);
}

export { pool };
