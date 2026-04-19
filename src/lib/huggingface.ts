import { HfInference } from "@huggingface/inference";
import type { Message } from "@/types/chat";

const hf = new HfInference(import.meta.env.VITE_HUGGINGFACE_API_KEY);

const MODEL = "deepseek-ai/DeepSeek-R1";

export async function* streamChat(messages: Message[]) {
  const stream = hf.chatCompletionStream({
    model: MODEL,
    messages: messages.map((m) => ({ role: m.role, content: m.content })),
    max_tokens: 1024,
  });

  for await (const chunk of stream) {
    const token = chunk.choices[0]?.delta?.content;
    if (token) yield token;
  }
}
