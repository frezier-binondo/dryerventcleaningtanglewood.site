import Link from "next/link";
import { ExternalLink } from "lucide-react";
import React from "react";

interface RichTextProps {
  text: string;
  className?: string;
  dark?: boolean;
}

/**
 * Renders prose paragraphs containing inline markdown links:
 * - Internal links: [anchor text](/path) -> Next.js Link with underlined pop-up color
 * - External links: [anchor text](https://...) -> <a> with rel="nofollow noopener noreferrer", external icon, underlined pop-up color
 */
export function RichText({ text, className = "", dark = false }: RichTextProps) {
  const regex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const label = match[1];
    const href = match[2];
    const isExternal = href.startsWith("http://") || href.startsWith("https://");

    if (isExternal) {
      parts.push(
        <a
          key={`ext-${keyIdx++}`}
          href={href}
          target="_blank"
          rel="nofollow noopener noreferrer"
          className={dark ? "body-link-dark" : "body-link-external"}
        >
          {label}
          <ExternalLink className="inline-block w-3.5 h-3.5 ml-1 -mt-0.5 align-middle" aria-hidden="true" />
        </a>
      );
    } else {
      parts.push(
        <Link
          key={`int-${keyIdx++}`}
          href={href}
          className={dark ? "body-link-dark" : "body-link"}
        >
          {label}
        </Link>
      );
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <p className={className}>{parts}</p>;
}
