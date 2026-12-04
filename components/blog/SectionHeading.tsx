import { slugifyHeading } from "@/lib/blog/mdx";

interface SectionHeadingProps {
  level: 2 | 3;
  id?: string;
  children?: React.ReactNode;
}

export function SectionHeading({ level, id, children }: SectionHeadingProps) {
  const text = extractText(children);
  const resolvedId = id || slugifyHeading(text);
  const Tag = `h${level}` as "h2" | "h3";

  return (
    <Tag
      id={resolvedId}
      className="section-heading group scroll-mt-24"
      style={{
        marginTop: "var(--prose-section-gap)",
        marginBottom: "1rem",
        fontWeight: 600,
      }}
    >
      {children}
      <a
        href={`#${resolvedId}`}
        className="anchor-link ml-2 text-[var(--blog-text-muted)] no-underline opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label={`Link to ${text}`}
      >
        #
      </a>
    </Tag>
  );
}

function extractText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractText).join("");
  }
  if (node && typeof node === "object" && "props" in node) {
    return extractText((node as { props?: { children?: ReactNodePlaceholder } }).props?.children);
  }
  return "";
}

type ReactNodePlaceholder = React.ReactNode;
