import type { ReactNode } from "react";
import { SiteChat } from "@/components/site-chat";
import { es } from "@/content/es";
import { fontVariables } from "@/lib/fonts";
import "../globals.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={fontVariables}>
      <body>
        {children}
        <SiteChat content={es} />
      </body>
    </html>
  );
}
