import type { LlmApiMessage } from "@/lib/messageContent";

export interface Text2TextRequest {
  messages: LlmApiMessage[];
}
