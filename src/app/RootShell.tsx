import type { ReactNode } from "react";
import type { Locale } from "@/content/locale";
import { Footer } from "@/sections/Footer";
import { Header } from "@/sections/Header";
import { fontVariables } from "./fonts";
import "./globals.css";

// Ставить тему до першого показу сторінки: збережений вибір або тема пристрою
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)})()`;

export function RootShell({ lang, children }: { lang: Locale; children: ReactNode }) {
  return (
    <html lang={lang} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Header lang={lang} />
        {children}
        <Footer lang={lang} />
      </body>
    </html>
  );
}
