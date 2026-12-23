import type { HomeContent } from "@/content/types";
import { ChatWidget } from "./chat-widget";

/** The chat appears only in builds that have an API key, so visitors never see one that can't answer. */
export function SiteChat({ content }: { content: HomeContent }) {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  return <ChatWidget chat={content.chat} contactCta={content.contactCta} locale={content.locale} />;
}
