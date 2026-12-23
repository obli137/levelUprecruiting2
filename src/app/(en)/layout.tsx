import type { ReactNode } from "react";
import { SiteChat } from "@/components/site-chat";
import { en } from "@/content/en";
import { fontVariables } from "@/lib/fonts";
import "../globals.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        {children}
        <SiteChat content={en} />
      </body>
    </html>
  );
}
