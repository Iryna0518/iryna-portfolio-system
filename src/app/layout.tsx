import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ірина ШТ — UI/UX-дизайнерка",
  description: "Портфоліо UI/UX-дизайнерки Ірини ШТ",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
