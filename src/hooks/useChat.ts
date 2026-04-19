import { useCallback, useState } from "react";
import { streamChat } from "@/lib/huggingface";
import type { ChatState, Message } from "@/types/chat";

export function useChat() {
  const [state, setState] = useState<ChatState>({
    messages: [],
    isStreaming: false,
    error: null,
  });

  const sendMessage = useCallback(
    async (userText: string) => {
      const trimmed = userText.trim();
      if (!trimmed) return;

      const userMessage: Message = {
        id: crypto.randomUUID(),
        role: "user",
        content: trimmed,
      };

      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: "",
      };

      // Snapshot history before state update to avoid stale closure
      const history = [...state.messages, userMessage];

      setState((prev) => ({
        ...prev,
        messages: [...prev.messages, userMessage, assistantMessage],
        isStreaming: true,
        error: null,
      }));

      try {
        for await (const token of streamChat(history)) {
          setState((prev) => {
            const msgs = [...prev.messages];
            const last = msgs[msgs.length - 1];
            msgs[msgs.length - 1] = { ...last, content: last.content + token };
            return { ...prev, messages: msgs };
          });
        }
      } catch (err) {
        setState((prev) => ({
          ...prev,
          error: err instanceof Error ? err.message : "Something went wrong.",
        }));
      } finally {
        setState((prev) => ({ ...prev, isStreaming: false }));
      }
    },
    [state.messages]
  );

  const clearMessages = useCallback(() => {
    setState({ messages: [], isStreaming: false, error: null });
  }, []);

  return { ...state, sendMessage, clearMessages };
}
