import Anthropic from "@anthropic-ai/sdk";
import type { BetaMessageStream } from "@anthropic-ai/sdk/lib/BetaMessageStream";
import { en } from "@/content/en";
import { es } from "@/content/es";
import { chatInstructions, maxMessages, maxQuestionLength, type ChatRequest } from "@/lib/chat";

const instructions = { en: chatInstructions(en), es: chatInstructions(es) };

/** Answers can be longer than questions, but the browser sends them back, so they need a limit too. */
const maxAnswerLength = 10000;

function parseRequest(body: unknown): ChatRequest | null {
  const { locale, messages } = (body ?? {}) as Partial<ChatRequest>;
  if (locale !== "en" && locale !== "es") return null;
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > maxMessages) return null;
  const valid = messages.every((message, index) => {
    const role = index % 2 === 0 ? "user" : "assistant";
    const limit = role === "user" ? maxQuestionLength : maxAnswerLength;
    return (
      message?.role === role &&
      typeof message.content === "string" &&
      message.content.trim() !== "" &&
      message.content.length <= limit
    );
  });
  if (!valid || messages.length % 2 === 0) return null;
  return { locale, messages: messages.map(({ role, content }) => ({ role, content })) };
}

function isSameSite(request: Request) {
  const origin = request.headers.get("origin");
  return origin !== null && URL.canParse(origin) && new URL(origin).host === request.headers.get("host");
}

async function* textOf(stream: BetaMessageStream): AsyncGenerator<string, void> {
  for await (const event of stream) {
    if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
      yield event.delta.text;
    }
  }
  const { stop_reason } = await stream.finalMessage();
  if (stop_reason === "refusal") throw new Error("The model declined to answer");
}

/** Streams the answer as plain text. */
export async function POST(request: Request) {
  if (!process.env.ANTHROPIC_API_KEY) return new Response(null, { status: 503 });
  if (!isSameSite(request)) return new Response(null, { status: 403 });
  const chat = parseRequest(await request.json().catch(() => null));
  if (!chat) return new Response(null, { status: 400 });

  const stream = new Anthropic().beta.messages.stream(
    {
      model: "claude-opus-5-6",
      max_tokens: 2000,
      output_config: { effort: "low" },
      system: [
        { type: "text", text: instructions[chat.locale], cache_control: { type: "ephemeral" } },
      ],
      messages: chat.messages,
      // If a safety classifier declines a question, another model answers it.
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
    },
    { signal: request.signal },
  );

  const text = textOf(stream);
  let first: IteratorResult<string>;
  try {
    // Wait for the first words, so that a failure before them has an error status.
    first = await text.next();
    if (first.done) throw new Error("The model returned no text");
  } catch (error) {
    if (!request.signal.aborted) console.error("Chat request failed", error);
    return new Response(null, { status: 502 });
  }

  const encoder = new TextEncoder();
  const answer = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(encoder.encode(first.value));
    },
    async pull(controller) {
      try {
        const { done, value } = await text.next();
        if (done) controller.close();
        else controller.enqueue(encoder.encode(value));
      } catch (error) {
        if (!request.signal.aborted) console.error("Chat answer was cut off", error);
        // The browser sees a failed read and shows the error message.
        controller.error(error);
      }
    },
    cancel() {
      stream.abort();
    },
  });
  return new Response(answer, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
