/**
 * Injects escaped JSON-LD structured data into the document head/body.
 * Replaces '<' with unicode escape sequences to prevent script injection breakout.
 */
export default function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}