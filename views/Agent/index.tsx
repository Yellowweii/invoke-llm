"use client";

import { useEffect, useRef } from "react";
import { useChat } from "@/hooks/useChat";
import { ChatHeader } from "@/views/Agent/components/ChatHeader";
import { EmptyState } from "@/views/Agent/components/EmptyState";
import { MessageBubble } from "@/views/Agent/components/MessageBubble";
import { LoadingIndicator } from "@/views/Agent/components/LoadingIndicator";
import { ChatInput } from "@/views/Agent/components/ChatInput";

export const Agent = () => {
  const {
    messages,
    input,
    isLoading,
    setInput,
    handleSend,
    handleStop,
    clearMessages,
  } = useChat();

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = async () => {
    if (!input.trim() || isLoading) {
      return;
    }

    const content = input;
    await handleSend(content);
  };

  return (
    <div className="flex flex-col h-dvh bg-[#0a0a0a] text-white safe-area-inset">
      <ChatHeader onClear={clearMessages} />

      <main className="flex-1 overflow-y-auto py-4 sm:py-6">
        <div className="mx-auto max-w-[850px] px-4 sm:px-6 space-y-4 sm:space-y-6">
          {messages.length === 0 && <EmptyState />}

          {messages.map((message, index) => (
            <MessageBubble
              key={message.id}
              message={message}
              isGenerating={
                isLoading &&
                message.role === "assistant" &&
                index === messages.length - 1
              }
            />
          ))}

          {isLoading && messages[messages.length - 1]?.role !== "assistant" && (
            <LoadingIndicator />
          )}

          <div ref={bottomRef} />
        </div>
      </main>

      <footer className="flex-none pb-3 pt-2 sm:pb-6 safe-area-bottom">
        <div className="mx-auto max-w-[850px] px-4 sm:px-6">
          <ChatInput
            value={input}
            onChange={setInput}
            onSubmit={handleSubmit}
            onStop={handleStop}
            isLoading={isLoading}
          />
        </div>
      </footer>
    </div>
  );
};
