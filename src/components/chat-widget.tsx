"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { HomeContent, Locale } from "@/content/types";
import { maxMessages, maxQuestionLength, type Ask, type ChatMessage } from "@/lib/chat";
import { whatsappUrl } from "@/lib/site";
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

export function ChatWidget({ chat, contactCta, locale, ask = askServer }: {
  chat: HomeContent["chat"];
  contactCta: string;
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
  /** The chat was open, so closing it moves the focus back to the button. */
  const returnFocus = useRef(false);
  const log = useRef<HTMLDivElement>(null);
  const request = useRef<AbortController>(null);
  const busy = answer !== null;

  useEffect(() => {
    if (open) input.current?.focus();
    else if (returnFocus.current) toggle.current?.focus();
    returnFocus.current = open;
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, answer, failed, open]);

  useEffect(() => () => request.current?.abort(), []);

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
        if (event.key === "Escape" && open) setOpen(false);
      }}
    >
      {open && (
        <section
          aria-label={chat.title}
          className="flex h-[560px] max-h-[calc(100dvh-40px)] w-[380px] max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-lg border border-lavender bg-surface"
        >
          <div className="flex items-start gap-3 bg-violet py-4 pr-2 pl-5 text-on-violet">
            <Avatar className="size-13" />
            <div className="min-w-0 grow">
              <h2 className="font-display text-[18px] font-semibold">{chat.title}</h2>
              <p className="text-[13px] leading-[1.45] text-on-violet-muted">{chat.note}</p>
            </div>
            <button
              type="button"
              aria-label={chat.close}
              onClick={() => setOpen(false)}
              className="-mt-2 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md hover:bg-violet-line focus-visible:outline-2 focus-visible:outline-cyan"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="size-5 fill-none stroke-current stroke-2 [stroke-linecap:round]"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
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
              <ButtonLink href={whatsappUrl} variant="secondary" compact>
                {contactCta}
              </ButtonLink>
            </div>
          </div>
        </section>
      )}
      {!open && (
        <button
          ref={toggle}
          type="button"
          onClick={() => setOpen(true)}
          className="group flex cursor-pointer items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
        >
          <span className="rounded-md border border-line bg-surface px-3.5 py-2 text-[15px] font-semibold text-violet group-hover:border-lavender max-sm:sr-only">
            {chat.open}
          </span>
          <Avatar className="size-19 max-sm:size-16" />
        </button>
      )}
    </div>
  );
}

function Bubble({ role, children }: { role: ChatMessage["role"]; children: string }) {
  const text = "min-w-0 rounded-card-sm px-4 py-2.5 break-words whitespace-pre-wrap";
  if (role === "user") {
    return <p className={`max-w-[85%] self-end bg-violet text-on-violet ${text}`}>{children}</p>;
  }
  return (
    <div className="flex max-w-[92%] items-start gap-2 self-start">
      <Avatar className="mt-1 size-9" />
      <p className={`bg-bg-alt text-text ${text}`}>{children}</p>
    </div>
  );
}

function Avatar({ className }: { className: string }) {
  return (
    <Image
      src="/img/chat-bot.webp"
      alt=""
      width={256}
      height={256}
      loading="eager"
      className={`max-w-none shrink-0 ${className}`}
    />
  );
}
