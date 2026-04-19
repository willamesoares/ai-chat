export type MessageRole = "user" | "assistant";

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
}

export interface ChatState {
  messages: Message[];
  isStreaming: boolean;
  error: string | null;
}
