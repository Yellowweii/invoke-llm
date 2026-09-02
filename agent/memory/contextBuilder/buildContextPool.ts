import type { ContextPool, MemoryFact } from "@/agent/types/memory";
import type { Message } from "@/agent/types/message";
import { formatContextMessage } from "@/agent/memory/contextBuilder/formatContextMessage";
import { SUMMARY_BATCH_SIZE } from "@/constants/memory";

export interface BuildContextPoolInput {
  messages: Message[];
  summarizedBatchCount: number;
  conversationSummary: string;
  longTermMemories: MemoryFact[];
}

export const buildContextPool = (input: BuildContextPoolInput): ContextPool => {
  const {
    messages,
    summarizedBatchCount,
    conversationSummary,
    longTermMemories,
  } = input;

  const summarizedCount = summarizedBatchCount * SUMMARY_BATCH_SIZE;
  const latestUserIndex = messages.findLastIndex(
    (message) => message.role === "user",
  );
  const latestUser =
    latestUserIndex >= 0 ? messages[latestUserIndex] : undefined;

  const recentRawMessages =
    latestUserIndex >= 0
      ? messages.slice(summarizedCount, latestUserIndex)
      : messages.slice(summarizedCount);

  const allMessages = messages
    .map((message) => formatContextMessage(message))
    .filter((message) => message.content.trim());

  return {
    currentMessage: latestUser ? formatContextMessage(latestUser) : null,
    recentMessages: recentRawMessages.map((message) =>
      formatContextMessage(message),
    ),
    allMessages,
    summary: conversationSummary,
    longTermMemories,
  };
};
