// app/api/chat/route.ts（后端接口，只在服务器运行）
import { streamText } from 'ai';
import { openai } from '@ai-sdk/openai';

export async function POST(req: Request) {
  // 后端逻辑：接收请求、调用 AI、返回流式响应
  const { messages } = await req.json();
  const result: any = await streamText({ model: openai('gpt-3.5-turbo'), messages });
  return result.toDataStreamResponse();
}
// export async function GET() {
//   return Response.json({
//     message: "我是后端接口，前端可以调用我"
//   })
// }
// route.ts = 写接口的，供前端调用的后端代码 route.ts 里可以直接操作数据库！
// export async function GET() {}    → 查询数据
// export async function POST() {}   → 新增/提交
// export async function PUT() {}    → 修改
// export async function DELETE() {} → 删除
// 用来写复杂逻辑
// 用来写给前端调用的接口
// 用来写增删改
// 用来写AI 流式、登录、权限、文件上传
// 可以操作数据库
// 不渲染页面，只返回数据
