/**
 * Renders schema.org structured data. "<" is escaped so content in the data
 * can never close the script tag (prevents XSS via JSON-LD).
 */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
