import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import { posts } from './schema';

const sqlite = new Database('./database.db');
export const db = drizzle(sqlite, {
  schema: { posts },
});
export * from './schema';
// 1. 数据库连接与导出 (lib/db/index.ts)
// 2. 表结构定义 (lib/db/schema.ts)
// 3. Drizzle 配置 (drizzle.config.ts)
// 4. Next.js 页面查询 (app/posts/page.tsx)
// 5. 环境变量 (.env.local)
// 6.执行迁移，创建表 npx drizzle-kit migrate
// 

