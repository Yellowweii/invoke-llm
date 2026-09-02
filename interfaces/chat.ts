import type { Message } from "@/agent/types/message";

export interface UseChatReturn {
  messages: Message[];
  input: string;
  isLoading: boolean;
  setInput: (value: string) => void;
  handleSend: (content: string) => Promise<void>;
  handleStop: () => void;
  clearMessages: () => void;
}
