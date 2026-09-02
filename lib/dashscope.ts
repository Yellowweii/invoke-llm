import {
  DEFAULT_DASHSCOPE_COMPATIBLE_BASE_URL,
  DEFAULT_TEXT_MODEL,
} from "@/constants/dashscope";

const trimTrailingSlash = (url: string) => url.replace(/\/+$/, "");

export const getDashScopeApiKey = (): string => {
  const key = process.env.DASHSCOPE_API_KEY ?? process.env.LLM_API_KEY;
  if (!key?.trim()) {
    throw new Error("缺少 DASHSCOPE_API_KEY 或 LLM_API_KEY");
  }
  return key.trim();
};

export const getDashScopeCompatibleBaseUrl = (): string =>
  trimTrailingSlash(
    process.env.LLM_API_BASE_URL ??
      process.env.DASHSCOPE_COMPATIBLE_BASE_URL ??
      DEFAULT_DASHSCOPE_COMPATIBLE_BASE_URL,
  );

export const buildDashScopeAuthHeaders = (): Record<string, string> => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${getDashScopeApiKey()}`,
});

export const resolveTextModel = (): string =>
  process.env.LLM_TEXT_MODEL ?? DEFAULT_TEXT_MODEL;

export const fetchDashScopeChatCompletions = (
  body: Record<string, unknown>,
  signal: AbortSignal,
): Promise<Response> =>
  fetch(`${getDashScopeCompatibleBaseUrl()}/chat/completions`, {
    method: "POST",
    headers: buildDashScopeAuthHeaders(),
    body: JSON.stringify(body),
    signal,
  });
