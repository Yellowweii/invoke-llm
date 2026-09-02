import type { Text2TextRequest } from "@/interfaces/text2Text";
import {
  fetchDashScopeChatCompletions,
  resolveTextModel,
} from "@/lib/dashscope";

export const POST = async (req: Request) => {
  const { messages } = (await req.json()) as Text2TextRequest;
  const signal = req.signal;

  if (!Array.isArray(messages) || messages.length === 0) {
    return Response.json({ error: "缺少对话消息" }, { status: 400 });
  }

  const response = await fetchDashScopeChatCompletions(
    {
      model: resolveTextModel(),
      messages,
      stream: true,
    },
    signal,
  );

  if (!response.ok) {
    throw new Error(`LLM API 请求失败: ${response.status}`);
  }

  return new Response(response.body, {
    headers: {
      "Content-Type": "text/event-stream",
    },
  });
};
