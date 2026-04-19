import { Bot } from "lucide-react";
import { useChat } from "@/hooks/useChat";
import { ChatHistory } from "./ChatHistory";
import { ChatInput } from "./ChatInput";

export function ChatPage() {
  const { messages, isStreaming, error, sendMessage } = useChat();

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <header className="flex items-center gap-2 border-b px-4 py-3 shrink-0">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Bot className="h-4 w-4" />
        </div>
        <div>
          <h1 className="text-sm font-semibold leading-none">AI Chat</h1>
          <p className="text-xs text-muted-foreground mt-0.5">DeepSeek-R1</p>
        </div>
      </header>

      {/* Chat history */}
      <ChatHistory messages={messages} isStreaming={isStreaming} />

      {/* Error banner */}
      {error && (
        <div className="mx-4 mb-2 rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive">
          {error}
        </div>
      )}

      {/* Input */}
      <ChatInput onSend={sendMessage} isStreaming={isStreaming} />
    </div>
  );
}
