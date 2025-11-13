import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import * as schema from "@shared/schema";
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// SQLite 데이터베이스 파일 경로
const dbPath = process.env.DATABASE_PATH || path.join(__dirname, '../database.sqlite');

// SQLite 데이터베이스 연결
export const sqlite = new Database(dbPath);
export const db = drizzle(sqlite, { schema });
