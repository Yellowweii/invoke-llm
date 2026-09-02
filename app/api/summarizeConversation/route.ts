import {
  CONVERSATION_SUMMARY_SYSTEM_PROMPT,
  INCREMENTAL_CONVERSATION_SUMMARY_SYSTEM_PROMPT,
} from "@/constants/systemPrompts";
import type { SummarizeConversationRequest } from "@/interfaces/summarizeConversation";
import { formatHistoryMessages } from "@/agent/memory/summary/formatHistoryMessages";
import type { LlmApiMessage } from "@/lib/messageContent";
import {
  fetchDashScopeChatCompletions,
  resolveTextModel,
} from "@/lib/dashscope";

type SummaryLlmMessage = LlmApiMessage;

export const POST = async (req: Request) => {
  try {
    const { messages, previousSummary } =
      (await req.json()) as SummarizeConversationRequest;
    const signal = req.signal;

    if (!Array.isArray(messages) || messages.length === 0) {
      return Response.json({ error: "缺少待摘要的消息" }, { status: 400 });
    }

    const isIncremental = Boolean(previousSummary?.trim());

    const systemContent = isIncremental
      ? `${INCREMENTAL_CONVERSATION_SUMMARY_SYSTEM_PROMPT}\n\n# 已有摘要\n\n${previousSummary}`
      : CONVERSATION_SUMMARY_SYSTEM_PROMPT;

    const llmMessages: SummaryLlmMessage[] = [
      { role: "system", content: systemContent },
      ...formatHistoryMessages(messages),
    ];

    const response = await fetchDashScopeChatCompletions(
      {
        model: resolveTextModel(),
        messages: llmMessages,
      },
      signal,
    );

    if (!response.ok) {
      return Response.json(
        { error: "对话摘要生成失败，请稍后重试" },
        { status: response.status },
      );
    }

    const raw = (await response.json()).choices[0].message.content as string;

    return Response.json(raw.trim());
  } catch (error) {
    console.error("summarizeConversation error:", error);
    return Response.json({ error: "服务器内部错误" }, { status: 500 });
  }
};
