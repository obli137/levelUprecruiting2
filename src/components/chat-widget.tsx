"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { HomeContent, Locale } from "@/content/types";
import { maxMessages, maxQuestionLength, type Ask, type ChatMessage } from "@/lib/chat";
import { bookingUrl } from "@/lib/site";
import { ButtonLink } from "./ui";

const askServer: Ask = async (request, onText, signal) => {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
    signal,
  });
  if (!response.ok || !response.body) throw new Error(`Chat failed: ${response.status}`);
  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    text += value;
    onText(text);
  }
  if (!text.trim()) throw new Error("Chat returned no text");
};

export function ChatWidget({ chat, bookCta, locale, ask = askServer }: {
  chat: HomeContent["chat"];
  bookCta: string;
  locale: Locale;
  /** Replaced in the static preview, which has no server. */
  ask?: Ask;
}) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [answer, setAnswer] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [draft, setDraft] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const request = useRef<AbortController>(null);
  const busy = answer !== null;

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, answer, failed, open]);

  useEffect(() => () => request.current?.abort(), []);

  function close() {
    setOpen(false);
    toggle.current?.focus();
  }

  async function send(text: string) {
    const question = text.trim();
    if (!question || busy) return;
    // After a failure the last question has no answer, so the new one replaces it.
    const answered = messages.at(-1)?.role === "user" ? messages.slice(0, -1) : messages;
    const next: ChatMessage[] = [...answered, { role: "user", content: question }];
    const controller = new AbortController();
    request.current = controller;
    setMessages(next);
    setDraft("");
    setFailed(false);
    setAnswer("");
    let reply = "";
    try {
      await ask(
        { locale, messages: next.slice(-maxMessages) },
        (current) => {
          reply = current;
          setAnswer(current);
        },
        controller.signal,
      );
      setMessages([...next, { role: "assistant", content: reply }]);
    } catch {
      if (controller.signal.aborted) return;
      setFailed(true);
      setDraft(question);
    }
    setAnswer(null);
    input.current?.focus();
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    void send(draft);
  }

  return (
    <div
      className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3 max-sm:right-4 max-sm:bottom-4"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) close();
      }}
    >
      {open && (
        <section
          id="chat-panel"
          aria-label={chat.title}
          className="flex h-[560px] max-h-[calc(100dvh-112px)] w-[380px] max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-lg border border-lavender bg-surface"
        >
          <div className="bg-violet px-5 py-4 text-on-violet">
            <h2 className="font-display text-[18px] font-semibold">{chat.title}</h2>
            <p className="text-[13px] text-on-violet-muted">{chat.note}</p>
          </div>
          <div
            ref={log}
            role="log"
            aria-busy={busy}
            tabIndex={0}
            className="flex min-h-0 grow flex-col gap-3 overflow-y-auto p-5 text-[15px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal"
          >
            <Bubble role="assistant">{chat.greeting}</Bubble>
            {messages.length === 0 && (
              <ul className="flex flex-col items-start gap-2">
                {chat.questions.map((question) => (
                  <li key={question}>
                    <button
                      type="button"
                      onClick={() => void send(question)}
                      className="min-h-11 cursor-pointer rounded-md border border-lavender px-4 py-2 text-left font-medium text-violet hover:bg-bg-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                    >
                      {question}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {messages.map((message, index) => (
              <Bubble key={index} role={message.role}>
                {message.content}
              </Bubble>
            ))}
            {busy && <Bubble role="assistant">{answer || `${chat.typing}…`}</Bubble>}
            {failed && <Bubble role="assistant">{chat.error}</Bubble>}
          </div>
          <div className="border-t border-line p-4">
            <form onSubmit={submit} className="flex gap-2">
              <input
                ref={input}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                aria-label={chat.inputLabel}
                placeholder={chat.placeholder}
                maxLength={maxQuestionLength}
                autoComplete="off"
                className="min-h-11 min-w-0 grow rounded-md border border-lavender bg-surface px-3 text-[16px] text-ink placeholder:text-subtle focus-visible:outline-2 focus-visible:outline-teal"
              />
              <button
                type="submit"
                aria-disabled={busy || !draft.trim()}
                className="min-h-11 cursor-pointer rounded-md bg-violet px-4 text-[15px] font-semibold text-on-violet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
              >
                {chat.send}
              </button>
            </form>
            <div className="mt-3 *:w-full *:justify-center">
              <ButtonLink href={bookingUrl} variant="secondary" compact>
                {bookCta}
              </ButtonLink>
            </div>
          </div>
        </section>
      )}
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls={open ? "chat-panel" : undefined}
        onClick={() => (open ? close() : setOpen(true))}
        className="inline-flex min-h-13 cursor-pointer items-center gap-2.5 rounded-lg border border-lavender bg-violet px-5 text-[15px] font-semibold text-on-violet hover:bg-violet-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
      >
        <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-none stroke-cyan stroke-2 [stroke-linecap:round] [stroke-linejoin:round]">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />}
        </svg>
        {open ? chat.close : chat.open}
      </button>
    </div>
  );
}

function Bubble({ role, children }: { role: ChatMessage["role"]; children: string }) {
  const look =
    role === "user" ? "self-end bg-violet text-on-violet" : "self-start bg-bg-alt text-text";
  return (
    <p className={`max-w-[85%] rounded-card-sm px-4 py-2.5 break-words whitespace-pre-wrap ${look}`}>
      {children}
    </p>
  );
}
