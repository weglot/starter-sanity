import { defineField, defineType } from "sanity";

// Everything editors write here is in English only. Weglot translates it on each page view.
export const homePage = defineType({
  name: "homePage",
  title: "Home page",
  type: "document",
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "product", title: "Product preview" },
    { name: "features", title: "Features" },
    { name: "pricing", title: "Pricing" },
    { name: "cta", title: "Final call to action" },
  ],
  fields: [
    defineField({ name: "badge", title: "Badge", type: "string", group: "hero" }),
    defineField({ name: "heroTitle", title: "Title (highlighted part)", type: "string", group: "hero" }),
    defineField({ name: "heroTitleEnd", title: "Title (end)", type: "string", group: "hero" }),
    defineField({ name: "heroSubtitle", title: "Subtitle", type: "text", rows: 3, group: "hero" }),
    defineField({ name: "ctaPrimary", title: "Main button", type: "string", group: "hero" }),
    defineField({ name: "ctaSecondary", title: "Second button", type: "string", group: "hero" }),
    defineField({ name: "insightTitle", title: "Insight title", type: "string", group: "product" }),
    defineField({ name: "insightText", title: "Insight text", type: "text", rows: 2, group: "product" }),
    defineField({
      name: "features",
      title: "Features",
      type: "array",
      group: "features",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "title", type: "string" }),
            defineField({ name: "text", type: "text", rows: 3 }),
          ],
        },
      ],
    }),
    defineField({
      name: "plans",
      title: "Plans",
      type: "array",
      group: "pricing",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "name", type: "string" }),
            defineField({ name: "price", title: "Monthly price per seat (USD)", type: "number" }),
            defineField({ name: "features", type: "array", of: [{ type: "string" }] }),
            defineField({ name: "cta", title: "Button", type: "string" }),
            defineField({ name: "highlighted", type: "boolean" }),
          ],
        },
      ],
    }),
    defineField({ name: "finalTitle", title: "Title", type: "string", group: "cta" }),
    defineField({ name: "finalSubtitle", title: "Subtitle", type: "text", rows: 2, group: "cta" }),
  ],
});
