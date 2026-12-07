"use client";

import { useState, type FormEvent } from "react";
import { useChat } from "@/hooks/useChat";

export function TestChatPanel() {
  const { messages, send } = useChat();
  const [draft, setDraft] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = draft.trim();
    if (!content || send.isPending) return;
    setDraft("");
    send.mutate(content);
  }

  return (
    <section className="flex h-[32rem] flex-col rounded-xl border border-stone-200 bg-white">
      <header className="border-b border-stone-200 px-4 py-3">
        <h2 className="text-sm font-semibold text-stone-900">Test chat</h2>
        <p className="text-xs text-stone-500">Try the assistant before it goes live.</p>
      </header>
      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {messages.length === 0 ? (
          <p className="text-sm text-stone-500">No messages yet.</p>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={
                message.role === "user"
                  ? "ml-8 rounded-lg bg-teal-800 px-3 py-2 text-sm text-white"
                  : "mr-8 rounded-lg bg-stone-100 px-3 py-2 text-sm text-stone-800"
              }
            >
              {message.content}
            </div>
          ))
        )}
      </div>
      {send.isError ? (
        <p className="px-4 text-sm text-red-700">{send.error.message}</p>
      ) : null}
      <form onSubmit={onSubmit} className="flex gap-2 border-t border-stone-200 p-3">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Ask something a customer might ask"
          className="flex-1 rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:border-teal-800"
        />
        <button
          type="submit"
          disabled={send.isPending}
          className="rounded-md bg-teal-800 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
        >
          Send
        </button>
      </form>
    </section>
  );
}
