import { DATABASE_URL } from "@/config/constants";
import { Client } from "pg";

const client = new Client({
  connectionString: DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

async function initDB() {
  try {
    await client.connect();
    await client.query(`
    CREATE TABLE IF NOT EXISTS urls (
    id SERIAL PRIMARY KEY,
    url VARCHAR(255) NOT NULL,
    short_url VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
  `);
    await client.end();
  } catch (err) {
    console.error("Error creating table:", err);
  }
}
export default initDB;
