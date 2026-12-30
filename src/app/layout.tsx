import type { Metadata } from "next";
import { Suspense } from "react";
import { siteText, siteUrl } from "@/content/site";
import { Footer } from "@/sections/Footer";
import { Header } from "@/sections/Header";
import { PreviewBanner } from "@/sections/PreviewBanner";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteText.uk.title,
  description: siteText.uk.description,
};

// До першого показу: тема (збережена або з пристрою) і мова документа за адресою
const initScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";var d=document.documentElement;d.setAttribute("data-theme",t);d.lang=/^\\/en(\\/|$)/.test(location.pathname)?"en":"uk"})()`;

/** Єдиний layout сайту: шапка й футер підключені лише тут. */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body>
        <Suspense>
          <PreviewBanner />
        </Suspense>
        {/* Suspense: на динамічних адресах (адмінка) адреса відома лише під час запиту */}
        <Suspense>
          <Header />
        </Suspense>
        {children}
        <Suspense>
          <Footer />
        </Suspense>
      </body>
    </html>
  );
}
