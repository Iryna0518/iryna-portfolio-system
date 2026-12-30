import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Intro } from "@/components/motion/Intro";
import { PageFade } from "@/components/motion/PageFade";
import { Words } from "@/components/motion/Words";
import { notFoundText } from "@/content/notFound";
import { paths } from "@/content/site";

export const metadata: Metadata = {
  title: `404 · ${notFoundText.uk.title} · ${notFoundText.en.title}`,
};

export default function NotFound() {
  const { uk, en } = notFoundText;

  return (
    <PageFade>
      <main>
        <Intro>
          <section aria-labelledby="not-found-title" className="px-6 py-section">
            <div className="mx-auto flex max-w-content flex-col items-start gap-8">
              <p data-intro="label" className="font-mono text-caption text-ink-muted">404</p>
              <div className="flex flex-col items-start gap-4">
                <h1 data-intro="title" id="not-found-title" className="font-heading text-title text-ink md:text-heading">
                  <Words text={uk.title} />
                </h1>
                <p data-intro="text" className="text-lead text-ink-muted">{uk.text}</p>
                <div data-intro="actions">
                  <Button href={paths.work.uk}>{uk.works}</Button>
                </div>
              </div>
              <div lang="en" data-intro="text" className="flex flex-col items-start gap-4">
                <h2 className="font-heading text-subtitle text-ink">{en.title}</h2>
                <p className="text-body text-ink-muted">{en.text}</p>
                <Button variant="secondary" href={paths.work.en}>{en.works}</Button>
              </div>
            </div>
          </section>
        </Intro>
      </main>
    </PageFade>
  );
}
