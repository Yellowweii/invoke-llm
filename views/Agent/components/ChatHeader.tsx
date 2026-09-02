"use client";

import { ClearSessionIcon, AgentLogoIcon } from "@/svgs/chatHeader";

interface ChatHeaderProps {
  onClear: () => void;
}

export const ChatHeader = ({ onClear }: ChatHeaderProps) => {
  return (
    <header className="flex-none flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-white/10">
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="w-8 h-8 rounded-lg bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center">
          <AgentLogoIcon className="w-4 h-4 text-white" />
        </div>
        <div>
          <h1 className="text-base font-semibold text-white">
            Personal AI Agent
          </h1>
          <p className="text-xs text-white/40 hidden sm:block">智能对话</p>
        </div>
      </div>
      <button
        type="button"
        onClick={onClear}
        className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 text-xs text-white/60 hover:bg-white/10 hover:text-white/80 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a] motion-reduce:transition-none"
        aria-label="重置会话"
        title="重置会话"
      >
        <ClearSessionIcon />
        <span className="hidden sm:inline">重置会话</span>
      </button>
    </header>
  );
};
