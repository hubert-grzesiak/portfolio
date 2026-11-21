"use client";

import { DashboardTableOfContents } from "@components/blog/toc";
import type { TableOfContents } from "@/lib/toc";
import { useEffect, useState } from "react";

type TocItem = NonNullable<TableOfContents["items"]>[number];

export function ClientSideTableOfContents() {
  const [items, setItems] = useState<TocItem[]>([]);

  useEffect(() => {
    // rehype-autolink-headings wraps each heading's text in .subheading-anchor; h3+ nest under the previous h2
    const toc: TocItem[] = [];
    document
      .querySelectorAll<HTMLAnchorElement>(".subheading-anchor")
      .forEach((anchor) => {
        const item = {
          title: anchor.textContent ?? "",
          url: anchor.getAttribute("href") ?? "",
        };
        const parent = toc[toc.length - 1];
        if (anchor.parentElement?.tagName !== "H2" && parent) {
          (parent.items ??= []).push(item);
        } else {
          toc.push(item);
        }
      });
    setItems(toc);
  }, []);

  return <DashboardTableOfContents toc={{ items }} />;
}
