import { collection, config, fields } from "@keystatic/core";

// На живому сайті кейси зберігаються в GitHub. Локально за замовчуванням у файли;
// GitHub-режим локально: NEXT_PUBLIC_KEYSTATIC_GITHUB=1 npm run dev
const useGitHub =
  process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

export const repo = "Iryna0518/iryna-portfolio-system";

export default config({
  storage: useGitHub
    ? { kind: "github", repo }
    : { kind: "local" },
  collections: {
    work: collection({
      label: "Work",
      slugField: "title",
      path: "src/content/work/*/",
      columns: ["title", "order", "draft"],
      format: { contentField: "content" },
      // Кнопка «Preview» в адмінці: відкриває кейс (і чернетку) на сайті
      previewUrl: "/preview/start?to=/work/{slug}",
      schema: {
        title: fields.slug({
          name: {
            label: "Project title",
            description: "Short project name shown on the card. Example: Event finder app",
            validation: { isRequired: true },
          },
          slug: {
            label: "Page address",
            description: "Last part of the URL: lowercase Latin letters and hyphens. Example: event-finder-app",
            validation: {
              pattern: {
                regex: /^[a-z0-9]+(-[a-z0-9]+)*$/,
                message: "Use only lowercase Latin letters, digits and hyphens: no spaces or Cyrillic.",
              },
            },
          },
        }),
        type: fields.select({
          label: "Project type",
          description: "What you designed. Example: Mobile app",
          options: [
            { label: "Mobile app", value: "mobile" },
            { label: "Website", value: "web" },
          ],
          defaultValue: "mobile",
        }),
        role: fields.text({
          label: "Your role",
          description: "What you did in this project. Example: UI/UX designer",
          validation: { isRequired: true },
        }),
        year: fields.text({
          label: "Year",
          description: "When the project was made: four digits. Example: 2026",
          validation: {
            isRequired: true,
            pattern: { regex: /^20\d{2}$/, message: "Enter a year as four digits, for example 2026." },
          },
        }),
        tags: fields.array(fields.text({ label: "Tag", validation: { isRequired: true } }), {
          label: "Tags",
          description: "One to four short words. Example: Mobile, Prototype",
          itemLabel: (props) => props.value,
          validation: { length: { min: 1, max: 4 } },
        }),
        summary: fields.text({
          label: "Short description",
          description:
            "One sentence, problem and solution, up to 160 characters. Example: People miss local events, so I designed one place to find them.",
          multiline: true,
          validation: { isRequired: true, length: { min: 1, max: 160 } },
        }),
        content: fields.markdoc({
          label: "Case study text",
          description:
            "The full story: problem, research, wireframes, final screens, next steps. Start sections with headings, for example: Problem. Images inside the text: WebP.",
          options: {
            image: { directory: "src/assets/work", publicPath: "@/assets/work/" },
          },
        }),
        titleEn: fields.text({
          label: "Project title (English)",
          description: "Shown on /en. Empty: the Ukrainian title is used.",
        }),
        roleEn: fields.text({ label: "Your role (English)", description: "Example: UI/UX designer · student project" }),
        tagsEn: fields.array(fields.text({ label: "Tag", validation: { isRequired: true } }), {
          label: "Tags (English)",
          description: "Same tags as above, in English.",
          itemLabel: (props) => props.value,
          validation: { length: { max: 4 } },
        }),
        summaryEn: fields.text({
          label: "Short description (English)",
          description: "Up to 160 characters.",
          multiline: true,
          validation: { length: { max: 160 } },
        }),
        coverAltEn: fields.text({ label: "Cover description (English)" }),
        contentEn: fields.markdoc({
          label: "Case study text (English)",
          description: "Same sections as the Ukrainian text. Upload the images here too.",
          options: {
            image: { directory: "src/assets/work", publicPath: "@/assets/work/" },
          },
        }),
        cover: fields.image({
          label: "Cover image",
          description: "Picture on the project card. WebP, 3:2, for example 1500 × 1000 px.",
          directory: "src/assets/work",
          publicPath: "@/assets/work/",
          validation: { isRequired: true },
        }),
        coverAlt: fields.text({
          label: "Cover description",
          description: "What the cover shows, for screen readers. Example: Three screens of the event app",
          validation: { isRequired: true },
        }),
        shareImage: fields.image({
          label: "Sharing image",
          description: "Preview shown when the link is shared. JPG or PNG, 1200 × 630 px.",
          directory: "src/assets/work",
          publicPath: "@/assets/work/",
          validation: { isRequired: true },
        }),
        order: fields.integer({
          label: "Order",
          description: "Position in the list: the smallest number goes first. Do not repeat numbers. Example: 1",
          defaultValue: 1,
          validation: { isRequired: true, min: 1 },
        }),
        draft: fields.checkbox({
          label: "Draft",
          description: "Keep checked while the case is unfinished. Uncheck when it is ready to show.",
          defaultValue: true,
        }),
      },
    }),
  },
});
