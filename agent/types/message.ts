export type MessageContentPart = {
  type: "text";
  text?: string;
  loadingLabel?: string;
};

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: MessageContentPart[];
  timestamp: Date;
}
