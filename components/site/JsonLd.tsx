export function JsonLd({ data }: { data: Record<string, unknown> }) {
  // "<" is escaped so no value can close the script element.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c') }} />
}
