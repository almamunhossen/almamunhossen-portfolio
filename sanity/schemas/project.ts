import { defineField, defineType } from "sanity";

export const project = defineType({
  name: "project",
  title: "Portfolio Projects",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Project title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", title: "URL slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (Rule) => Rule.required() }),
    defineField({ name: "category", title: "Category", type: "string", options: { list: ["UI/UX Design", "Web Design", "WordPress", "Graphic Design", "Typography", "Branding & Packaging"] } }),
    defineField({ name: "coverImage", title: "Cover image", type: "image", options: { hotspot: true }, validation: (Rule) => Rule.required() }),
    defineField({ name: "gallery", title: "Project gallery", type: "array", of: [{ type: "image", options: { hotspot: true } }] }),
    defineField({ name: "summary", title: "Short summary", type: "text", rows: 3 }),
    defineField({ name: "description", title: "Project details", type: "array", of: [{ type: "block" }] }),
    defineField({ name: "projectUrl", title: "Live project URL", type: "url" }),
    defineField({ name: "publishedAt", title: "Published date", type: "datetime" }),
    defineField({ name: "featured", title: "Featured project", type: "boolean", initialValue: false }),
    defineField({ name: "seoTitle", title: "SEO title", type: "string" }),
    defineField({ name: "seoDescription", title: "SEO description", type: "text", rows: 2 })
  ],
  preview: { select: { title: "title", subtitle: "category", media: "coverImage" } }
});
