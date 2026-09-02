import type { ContextPool } from "@/agent/types/memory";
import type { LlmApiMessage } from "@/lib/messageContent";

export const buildChatMessages = (pool: ContextPool): LlmApiMessage[] => {
  const messages: LlmApiMessage[] = [];

  if (pool.summary.trim()) {
    messages.push({
      role: "system",
      content: `以下是较早对话的摘要，供理解上下文：\n${pool.summary.trim()}`,
    });
  }

  for (const message of pool.allMessages) {
    if (!message.content.trim()) {
      continue;
    }

    messages.push({
      role: message.role,
      content: message.content,
    });
  }

  return messages;
};
