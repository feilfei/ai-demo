import { Suspense } from 'react';

type Props = {
    params: Promise<{ newsDetail: string }>;
};
import Link from 'next/link';
// import { useParams } from 'next/navigation';
// 新闻主体（流式加载）
async function NewsContent({ id }: { id: string }) {
    // 模拟请求数据库/接口（2秒）
    await new Promise(resolve => setTimeout(resolve, 2000));

    return (
        <div className="border p-4 rounded-lg bg-white shadow mt-4">
            <h2 className="text-xl font-semibold">新闻内容</h2>
            <p className="mt-2">ID：{id}</p>
            <p className="mt-2">内容：服务端流式渲染完成</p>
        </div>
    );
}

// 页面外壳（立即显示）
export default async function NewsDetail({ params }: Props) {
    const { newsDetail } = await params;
    // const { id } = useParams();
    return (
        <div className="p-6 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold">新闻详情页</h1>
            <p className="text-gray-500 mt-1">ID：{newsDetail}</p>

            {/* 👇 流式核心：内容异步加载，不阻塞页面 */}
            <Suspense fallback={<div className="mt-4 text-yellow-500">⌛ 加载新闻内容中...</div>}>
                <NewsContent id={newsDetail} />
            </Suspense>
            <h1>Welcome to Next.js!</h1>
            <Link href="/about">About Us</Link>
            {/* id:{id} */}
        </div>
    );
}