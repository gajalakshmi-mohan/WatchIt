import pg from "pg";

export default function connectDB() {
  const pool = new pg.Pool({
    host: "localhost",
    user: "postgres",
    password: "postgres",
    port: 5555,
    database: "watch_it",
  });
  return pool;
}
