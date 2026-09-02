import type { ContextPool, MemoryFact } from "@/agent/types/memory";
import type { Message } from "@/agent/types/message";
import { buildContextPool } from "@/agent/memory/contextBuilder/buildContextPool";
import { summarizeMessages } from "@/agent/memory/summary/summarizeMessages";
import { ConversationStore } from "@/agent/memory/store/conversationStore";
import { MemoryStore } from "@/agent/memory/store/memoryStore";
import { SUMMARY_BATCH_SIZE } from "@/constants/memory";

export class MemoryManager {
  private conversationStore = new ConversationStore();

  private memoryStore = new MemoryStore();

  private conversationSummary = "";

  private summarizedBatchCount = 0;

  async syncMessages(messages: Message[], signal?: AbortSignal): Promise<void> {
    this.conversationStore.setMessages(messages);

    const batchCount = Math.floor(messages.length / SUMMARY_BATCH_SIZE);

    if (batchCount === 0) {
      this.conversationSummary = "";
      this.summarizedBatchCount = 0;
      return;
    }

    for (
      let batch = this.summarizedBatchCount + 1;
      batch <= batchCount;
      batch += 1
    ) {
      const batchStart = (batch - 1) * SUMMARY_BATCH_SIZE;
      const batchMessages = messages.slice(
        batchStart,
        batchStart + SUMMARY_BATCH_SIZE,
      );

      const summary = await summarizeMessages({
        messages: batchMessages,
        previousSummary: batch > 1 ? this.conversationSummary : undefined,
        signal,
      });

      this.conversationSummary = summary;
    }

    this.summarizedBatchCount = batchCount;
  }

  clear(): void {
    this.conversationStore.setMessages([]);
    this.memoryStore.setMemories([]);
    this.conversationSummary = "";
    this.summarizedBatchCount = 0;
  }

  addMemory(fact: MemoryFact): void {
    this.memoryStore.addMemory(fact);
  }

  buildContextPool(): ContextPool {
    return buildContextPool({
      messages: this.conversationStore.getMessages(),
      summarizedBatchCount: this.summarizedBatchCount,
      conversationSummary: this.conversationSummary,
      longTermMemories: this.memoryStore.getMemories(),
    });
  }
}
