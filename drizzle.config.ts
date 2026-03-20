// drizzle.config.ts
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'sqlite', // 你用的是 SQLite
  schema: './lib/db/schema.ts', // 你的表结构文件路径
  out: './drizzle', // 迁移文件输出目录
  dbCredentials: {
    url: './database.db', // 和 .env.local 里的 DATABASE_URL 保持一致
  },
});