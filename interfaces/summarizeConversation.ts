import type { Message } from "@/agent/types/message";

export interface SummarizeConversationRequest {
  messages: Message[];
  previousSummary?: string;
}
