import { collection, config, fields } from "@keystatic/core";

// На живому сайті кейси зберігаються в GitHub. Локально за замовчуванням у файли;
// GitHub-режим локально: NEXT_PUBLIC_KEYSTATIC_GITHUB=1 npm run dev
const useGitHub =
  process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

export default config({
  storage: useGitHub
    ? { kind: "github", repo: { owner: "Iryna0518", name: "iryna-portfolio-system" } }
    : { kind: "local" },
  collections: {
    work: collection({
      label: "Work",
      slugField: "title",
      path: "src/content/work/*/",
      columns: ["title", "order", "draft"],
      format: { contentField: "content" },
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
        cover: fields.image({
          label: "Cover image",
          description: "Picture on the project card. WebP, 3:2, for example 1500 × 1000 px.",
          directory: "src/assets/work",
          publicPath: "@/assets/work/",
        }),
        shareImage: fields.image({
          label: "Sharing image",
          description: "Preview shown when the link is shared. JPG or PNG, 1200 × 630 px.",
          directory: "src/assets/work",
          publicPath: "@/assets/work/",
        }),
        order: fields.integer({
          label: "Order",
          description: "Position in the list: the smallest number goes first. Example: 1",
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
