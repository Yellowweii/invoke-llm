import type { MessageContentPart } from "@/agent/types/message";
import type { MemoryManager } from "@/agent/memory/memoryManager";
import { textToTextWithMessages } from "@/agent/tools/textToText";
import { buildChatMessages } from "@/lib/buildChatMessages";
import { appendAssistantText } from "@/lib/messageContent";

export interface RunAgentPipelineOptions {
  messages: Parameters<MemoryManager["syncMessages"]>[0];
  memoryManager: MemoryManager;
  signal: AbortSignal;
  onContentChange: (content: MessageContentPart[]) => void;
}

export const runAgentPipeline = async (
  options: RunAgentPipelineOptions,
): Promise<void> => {
  const { messages, memoryManager, signal, onContentChange } = options;

  await memoryManager.syncMessages(messages, signal);

  const llmMessages = buildChatMessages(memoryManager.buildContextPool());
  let assistantContent: MessageContentPart[] = [{ type: "text", text: "" }];
  onContentChange(assistantContent);

  await textToTextWithMessages(
    llmMessages,
    (chunk) => {
      assistantContent = appendAssistantText(assistantContent, chunk);
      onContentChange(assistantContent);
    },
    () => {},
    signal,
  );
};
