import { toHTML } from "@portabletext/to-html";
import sanitizeHtml from "sanitize-html";

// Turns Sanity rich text (Portable Text) into HTML so Weglot can translate it.
export function richTextToHtml(blocks: any[] | undefined): string {
  if (!blocks || blocks.length === 0) return "";
  return toHTML(blocks);
}

// Cleans HTML before it is rendered: keeps text formatting and links, removes scripts,
// event handlers and anything else that could run code in the visitor's browser.
export function safeHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: ["p", "h2", "h3", "h4", "strong", "em", "b", "i", "u", "s", "code", "a", "ul", "ol", "li", "blockquote", "br", "span"],
    allowedAttributes: { a: ["href", "title", "rel", "target"] },
    allowedSchemes: ["http", "https", "mailto"],
    transformTags: { a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer" }) },
  });
}
