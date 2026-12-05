/** Serialize JSON-LD for a <script> tag, escaping "<" so it cannot close the tag. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
