/** JSON-LD blocks for search engines, one <script> each, in the order given. Each block is a JSON string. */
export default function StructuredData({ blocks }: { blocks: string[] }) {
  return (
    <>
      {blocks.map((json, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
      ))}
    </>
  );
}
