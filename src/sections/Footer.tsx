"use client";

import { Line } from "@/components/motion/Line";
import { Reveal } from "@/components/motion/Reveal";
import { usePathname } from "next/navigation";
import { Button } from "@/components/Button";
import { contactChannels, contactEmail, footerText } from "@/content/contact";
import { localeFromPath } from "@/content/locale";
import { navItems, paths } from "@/content/site";
import Link from "next/link";

/** Футер з контактами: на кожній сторінці. Канали без посилання не показуємо. */
export function Footer() {
  const pathname = usePathname();
  const lang = localeFromPath(pathname);
  const text = footerText[lang];
  const aboutLabel = navItems(lang).find((item) => item.href === paths.about[lang])?.label;
  const channels = contactChannels.filter((channel) => channel.href);

  // В адмінці Keystatic футера немає
  if (pathname.startsWith("/keystatic")) return null;

  // key: на кожній сторінці футер створюється заново, щоб поява рахувалася від її висоти
  return (
    <Reveal key={pathname}>
      <footer id="footer" aria-labelledby="footer-title" className="px-6 py-8">
        <div className="mx-auto flex max-w-content flex-col gap-8">
          <Line />
          <div className="flex flex-wrap items-center justify-between gap-6">
          <div data-reveal="item" className="flex flex-wrap items-center gap-6">
            <h2 id="footer-title" className="font-heading text-lead text-ink">
              <Link href={paths.contact[lang]} className="inline-block rounded-control py-1 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selection">
                {text.title}
              </Link>
            </h2>
            <Link href={paths.about[lang]} className="inline-block rounded-control py-1 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selection">
              {aboutLabel}
            </Link>
          </div>
          <ul className="flex flex-wrap items-center gap-3">
            {channels.map((channel) => (
              <li key={channel.label} data-reveal="item">
                <Button variant="secondary" href={channel.href}>
                  {channel.label}
                </Button>
              </li>
            ))}
            <li data-reveal="item">
              <a
                href={`mailto:${contactEmail}`}
                className="inline-block rounded-control py-1 text-body text-ink underline underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selection"
              >
                {contactEmail}
              </a>
            </li>
          </ul>
          </div>
        </div>
      </footer>
    </Reveal>
  );
}
