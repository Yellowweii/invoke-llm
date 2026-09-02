import type { Message } from "@/agent/types/message";

export interface SummarizeMessagesOptions {
  messages: Message[];
  previousSummary?: string;
  signal?: AbortSignal;
}

export const summarizeMessages = async (
  options: SummarizeMessagesOptions,
): Promise<string> => {
  const { messages, previousSummary, signal } = options;

  const response = await fetch("/api/summarizeConversation", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages, previousSummary }),
    signal,
  });

  if (!response.ok) {
    throw new Error("对话摘要生成失败，请稍后重试");
  }

  return (await response.json()) as string;
};
