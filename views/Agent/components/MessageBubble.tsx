import type { Message } from "@/agent/types/message";
import { LoadingDots } from "@/views/Agent/components/LoadingIndicator";
import { MessageTimestamp } from "@/views/Agent/components/MessageTimestamp";

interface MessageBubbleProps {
  message: Message;
  isGenerating?: boolean;
}

export const MessageBubble = ({
  message,
  isGenerating,
}: MessageBubbleProps) => {
  const isUser = message.role === "user";
  const text = message.content
    .filter((part) => part.type === "text")
    .map((part) => part.text ?? "")
    .join("\n")
    .trim();
  const loadingLabel = message.content.find(
    (part) => part.type === "text" && part.loadingLabel,
  )?.loadingLabel;
  const showSharedLoadingDots = !isUser && isGenerating && !text && !loadingLabel;

  const textBubbleClass = isUser
    ? "inline-flex max-w-full flex-col gap-2 rounded-2xl rounded-tr-sm bg-blue-500 px-4 py-3 text-left text-sm leading-relaxed whitespace-pre-wrap wrap-break-word text-white"
    : "inline-flex max-w-full flex-col gap-2 rounded-2xl rounded-tl-sm bg-white/5 px-4 py-3 text-left text-sm leading-relaxed whitespace-pre-wrap wrap-break-word text-white/90";

  return (
    <div
      className={`max-w-[92%] sm:max-w-[88%] ${isUser ? "ml-auto text-right" : ""}`}
    >
      <div
        className={`flex max-w-full flex-col gap-3 ${isUser ? "items-end" : "items-start"}`}
      >
        {(text || loadingLabel) && (
          <div className={textBubbleClass}>
            {text ? (
              <div className="min-w-0 whitespace-pre-wrap wrap-break-word">
                {text}
              </div>
            ) : (
              loadingLabel && (
                <div className="min-w-0 text-white/60">{loadingLabel}</div>
              )
            )}
          </div>
        )}
        {showSharedLoadingDots && (
          <div className={textBubbleClass}>
            <LoadingDots />
          </div>
        )}
      </div>

      <div className="mt-1 text-[10px] text-white/30">
        {isUser ? "你" : "Agent"}
        <MessageTimestamp timestamp={message.timestamp} />
      </div>
    </div>
  );
};
