// app/posts/page.tsx（服务端组件，无 'use client'） 服务端组件（直接查库 + 直接渲染）
import { db, posts } from '@/lib/db'

// app/posts/page.tsx
export default async function Page() {
    try {
        const allPosts = await db.select().from(posts);
        return allPosts.map((post: any) => <li key={post.id}>{post.title}</li>);
    } catch (error) {
        console.error('查询 posts 表失败:', error);
        return <div>获取数据失败，请检查数据库连接和表结构</div>;
    }
}

// 默认就是服务端
// 可以直接 await db.select() 查库
// 可以直接用你定义的 SQL（ORM）查询
// 查完直接渲染页面
// 不用写接口，不用调用 API
// 最快、最简单、最安全

// ✨ 最简单上线方式（你 1 分钟能学会）
// 把代码上传到 GitHub
// 打开 Vercel.com
// 导入 GitHub 仓库
// 点 Deploy
// ✅ 自动打包、自动上线、自带域名！