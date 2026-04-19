import { useEffect, useRef } from "react";
import type { Message } from "@/types/chat";
import { ChatMessage } from "./ChatMessage";

interface ChatHistoryProps {
  messages: Message[];
  isStreaming: boolean;
}

export function ChatHistory({ messages, isStreaming }: ChatHistoryProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: messages triggers scroll, not used inside effect body
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center text-muted-foreground text-sm">
        Start a conversation below.
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="flex flex-col py-2">
        {messages.map((message, index) => {
          const isLast = index === messages.length - 1;
          const isStreamingTarget =
            isStreaming && isLast && message.role === "assistant";
          return (
            <ChatMessage
              key={message.id}
              message={message}
              isStreamingTarget={isStreamingTarget}
            />
          );
        })}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
