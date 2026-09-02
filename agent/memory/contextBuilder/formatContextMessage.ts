import type { ContextMessage } from "@/agent/types/memory";
import type { Message } from "@/agent/types/message";
import { getMessageText } from "@/lib/messageContent";

export const formatContextMessage = (message: Message): ContextMessage => ({
  role: message.role,
  content: getMessageText(message),
});
