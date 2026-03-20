import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

// 文章表
export const posts = sqliteTable('posts', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  content: text('content'),
});