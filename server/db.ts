import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// DATABASE_URL이 있으면 PostgreSQL 사용, 없으면 SQLite 사용
let db: any;
let sqlite: any = null;

async function initDatabase() {
  // Vercel Postgres는 POSTGRES_URL을 사용
  const databaseUrl = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  
  if (databaseUrl) {
    // PostgreSQL (배포 환경)
    const schema = await import("@shared/schema-pg");
    const { Pool, neonConfig } = await import('@neondatabase/serverless');
    const ws = await import('ws');
    
    neonConfig.webSocketConstructor = ws.default;
    const pool = new Pool({ connectionString: databaseUrl });
    
    const { drizzle: drizzlePg } = await import('drizzle-orm/neon-serverless');
    db = drizzlePg(pool, { schema });
    
    console.log('✅ PostgreSQL 데이터베이스 연결 완료');
  } else {
    // SQLite (로컬 개발 환경)
    const schema = await import("@shared/schema");
    const Database = (await import('better-sqlite3')).default;
    const { drizzle: drizzleSqlite } = await import('drizzle-orm/better-sqlite3');
    
    const dbPath = process.env.DATABASE_PATH || path.join(__dirname, '../database.sqlite');
    sqlite = new Database(dbPath);
    db = drizzleSqlite(sqlite, { schema });
    
    console.log('✅ SQLite 데이터베이스 연결 완료');
  }
}

// 데이터베이스 초기화
await initDatabase();

export { db, sqlite };
