import { Bot, User } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Message } from "@/types/chat";
import { TypingIndicator } from "./TypingIndicator";

interface ChatMessageProps {
  message: Message;
  isStreamingTarget: boolean;
}

export function ChatMessage({ message, isStreamingTarget }: ChatMessageProps) {
  const isUser = message.role === "user";
  const isEmpty = message.content === "";

  return (
    <div
      className={cn(
        "flex gap-3 px-4 py-3",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      <div
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
          isUser
            ? "bg-primary text-primary-foreground"
            : "bg-muted text-muted-foreground"
        )}
      >
        {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>

      <div
        className={cn(
          "max-w-[75%] rounded-2xl px-4 py-2 text-sm",
          isUser
            ? "bg-primary text-primary-foreground rounded-tr-sm"
            : "bg-muted text-foreground rounded-tl-sm"
        )}
      >
        {isEmpty && isStreamingTarget ? (
          <TypingIndicator />
        ) : (
          <p className="whitespace-pre-wrap leading-relaxed">
            {message.content}
            {isStreamingTarget && (
              <span className="animate-pulse ml-0.5">▍</span>
            )}
          </p>
        )}
      </div>
    </div>
  );
}
