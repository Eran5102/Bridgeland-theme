/**
 * Server component that renders a <script type="application/ld+json"> tag
 * with the supplied JSON-LD schema object.
 */

interface JsonLdProps {
  /** Any valid Schema.org JSON-LD object (or array of objects). */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  schema: Record<string, any>;
}

export default function JsonLd({ schema }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
