import type { LlmApiMessage } from "@/lib/messageContent";
import type { Message } from "@/agent/types/message";
import { toLlmApiMessages } from "@/lib/messageContent";

export const formatHistoryMessages = (messages: Message[]): LlmApiMessage[] =>
  toLlmApiMessages(messages);
