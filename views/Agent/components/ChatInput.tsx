"use client";

import { useEffect, useRef, KeyboardEvent, ChangeEvent } from "react";
import { StopRecordingIcon } from "@/svgs/speechToText";
import { SendIcon } from "@/svgs/textarea";
import { CHAT_INPUT_PLACEHOLDER } from "@/constants/ui";

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onStop: () => void;
  isLoading: boolean;
}

export const ChatInput = ({
  value,
  onChange,
  onSubmit,
  onStop,
  isLoading,
}: ChatInputProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${Math.min(textarea.scrollHeight, 160)}px`;
    }
  }, [value]);

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSubmit();
    }
  };

  const iconBtn =
    "flex items-center justify-center w-8 h-8 rounded-lg transition-colors cursor-pointer disabled:cursor-not-allowed";
  const canSubmit = value.trim() && !isLoading;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="relative"
    >
      <div className="relative flex flex-col gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 transition-colors focus-within:border-white/20">
        <div className="flex items-end gap-2">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder={CHAT_INPUT_PLACEHOLDER.default}
            disabled={isLoading}
            rows={1}
            className="flex-1 resize-none bg-transparent py-1 text-sm leading-relaxed text-white outline-none placeholder:text-white/30 max-h-40 disabled:opacity-50"
            style={{ minHeight: "20px" }}
          />
          <div className="flex flex-none items-center gap-2">
            {isLoading && (
              <button
                type="button"
                onClick={onStop}
                className={`${iconBtn} bg-red-500/20 text-red-400 hover:bg-red-500/30`}
                title="停止生成"
                aria-label="停止生成"
              >
                <StopRecordingIcon />
              </button>
            )}
            <button
              type="submit"
              disabled={!canSubmit}
              className={`${iconBtn} bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-30`}
              aria-label="发送消息"
            >
              <SendIcon />
            </button>
          </div>
        </div>
      </div>
      <p className="text-center text-[10px] text-white/20 mt-2 hidden sm:block">
        Agent 输出仅供参考，重要决策请自行核实
      </p>
    </form>
  );
};
