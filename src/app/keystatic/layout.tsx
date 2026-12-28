import { Suspense } from "react";
import KeystaticApp from "./keystatic";

/** Адмінка Keystatic: редактор кейсів за адресою /keystatic. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense>
      <KeystaticApp />
      {children}
    </Suspense>
  );
}
