import type { LlmApiMessage } from "@/lib/messageContent";

export interface MemoryFact {
  key: string;
  value: string;
}

export interface ContextMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ContextPool {
  currentMessage: ContextMessage | null;
  recentMessages: ContextMessage[];
  allMessages: ContextMessage[];
  summary: string;
  longTermMemories: MemoryFact[];
}

export interface BuiltContext {
  systemContext: string;
  messages: LlmApiMessage[];
}
