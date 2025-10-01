import { config } from "dotenv";
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";

config({ path: ".env" }); // or .env.local

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export const db = drizzle(pool);

// Optional: export the pool if you need it elsewhere (migrations, raw queries)
export { pool };
