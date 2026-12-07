"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import type { ChatMessage, ChatResponse } from "@/types/api";

const CHAT_KEY = ["chat", "messages"] as const;

export function useChat() {
  const queryClient = useQueryClient();
  const messagesQuery = useQuery({
    queryKey: CHAT_KEY,
    queryFn: () => Promise.resolve([] as ChatMessage[]),
    initialData: [] as ChatMessage[],
    staleTime: Infinity,
  });
  const messages = messagesQuery.data;

  const send = useMutation({
    mutationFn: (content: string) =>
      api<ChatResponse>("/chat", {
        method: "POST",
        body: JSON.stringify({ message: content }),
      }),
    onMutate: async (content) => {
      await queryClient.cancelQueries({ queryKey: CHAT_KEY });
      const previous = queryClient.getQueryData<ChatMessage[]>(CHAT_KEY) ?? [];
      const optimistic: ChatMessage = {
        id: crypto.randomUUID(),
        role: "user",
        content,
        createdAt: new Date().toISOString(),
      };
      queryClient.setQueryData<ChatMessage[]>(CHAT_KEY, [...previous, optimistic]);
      return { previous };
    },
    onError: (_error, _content, context) => {
      queryClient.setQueryData(CHAT_KEY, context?.previous ?? []);
    },
    onSuccess: (data, content) => {
      const current = queryClient.getQueryData<ChatMessage[]>(CHAT_KEY) ?? [];
      const withoutPending = current.filter(
        (message) => !(message.role === "user" && message.content === content),
      );
      const now = new Date().toISOString();
      queryClient.setQueryData<ChatMessage[]>(CHAT_KEY, [
        ...withoutPending,
        {
          id: crypto.randomUUID(),
          role: "user",
          content,
          createdAt: now,
        },
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: data.reply,
          createdAt: now,
        },
      ]);
    },
  });

  return { messages, send };
}
