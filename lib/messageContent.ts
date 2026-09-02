import type { Message } from "@/agent/types/message";
import type { MessageContentPart } from "@/agent/types/message";

export type LlmApiMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

export const buildUserMessageContent = (text: string): MessageContentPart[] => [
  { type: "text", text },
];

export const getMessageText = (message: Message): string =>
  message.content
    .filter((part) => part.type === "text")
    .map((part) => part.text ?? "")
    .join("\n");

export const toLlmApiMessages = (messages: Message[]): LlmApiMessage[] =>
  messages.flatMap((message) => {
    const text = getMessageText(message).trim();
    if (!text) {
      return [];
    }

    return [{ role: message.role, content: text }];
  });

export const appendAssistantText = (
  content: MessageContentPart[],
  chunk: string,
): MessageContentPart[] => {
  const existing = content[0];

  if (existing?.type === "text") {
    return [{ type: "text", text: (existing.text ?? "") + chunk }];
  }

  return [{ type: "text", text: chunk }];
};
