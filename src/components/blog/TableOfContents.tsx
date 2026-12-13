import { ListBullets } from "@phosphor-icons/react/dist/ssr";
import { extractHeadings } from "@/lib/slugify";

/**
 * Server-rendered contents list — no client JS, and the internal links give
 * search engines extra structure for sitelinks.
 */
export function TableOfContents({ content }: { content: string }) {
  const headings = extractHeadings(content);

  // Not worth the visual weight on short posts.
  if (headings.length < 3) return null;

  return (
    <details
      open
      className="mb-12 rounded-lg border border-border bg-card p-5 [&_summary::-webkit-details-marker]:hidden"
    >
      <summary className="eyebrow flex cursor-pointer list-none items-center gap-2">
        <ListBullets size={14} weight="bold" />
        Nội dung bài viết
      </summary>
      <nav aria-label="Table of contents">
        <ol className="mt-4 space-y-2 border-t border-border pt-4">
          {headings.map((heading, index) => (
            <li
              key={`${heading.id}-${index}`}
              className={heading.level === 3 ? "ml-5" : ""}
            >
              <a
                href={`#${heading.id}`}
                className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
              >
                {heading.text}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </details>
  );
}
