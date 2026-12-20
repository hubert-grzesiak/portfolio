import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { catalog, slugs, type ToolSlug } from "./catalog";
import styles from "./tools.module.css";

const index = {
  title: "Free SEO & Developer Tools",
  description:
    "Explore free AI, SEO, design and developer tools. Count tokens, audit HTML, create social images and convert JSON to TypeScript in your browser.",
};
export function toolMetadata(slug?: ToolSlug): Metadata {
  const { title, description } = slug ? catalog[slug] : index;
  const path = slug ? "/tools/" + slug : "/tools";
  const images = [
    "/api/og?title=" + encodeURIComponent(slug ? catalog[slug].name : title),
  ];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, type: "website", url: path, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function ToolHeader({ slug }: { slug?: ToolSlug }) {
  const name = slug ? catalog[slug].name : "Free tools";
  const split = name.lastIndexOf(" ");
  const schema = slug
    ? {
        "@type": "WebApplication",
        name,
        description: catalog[slug].description,
        url: siteConfig.url + "/tools/" + slug,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Any",
        browserRequirements: [
          "code-beautifier",
          "seo-audit",
          "ai-token-counter",
        ].includes(slug)
          ? "Requires JavaScript and Web Workers"
          : "Requires JavaScript",
        offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
        author: {
          "@id": siteConfig.url + "/#person",
          "@type": "Person",
          name: siteConfig.author,
        },
      }
    : {
        "@type": "ItemList",
        name: index.title,
        itemListElement: slugs.map((id, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: catalog[id].name,
          url: siteConfig.url + "/tools/" + id,
        })),
      };
  return (
    <header className={styles.intro}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            ...schema,
          }).replace(/</g, "\\u003c"),
        }}
      />
      {slug && (
        <Link className={styles.back} href="/tools" prefetch={false}>
          <ArrowLeft size={15} aria-hidden />
          All tools
        </Link>
      )}
      <h1 className="font-display">
        {name.slice(0, split)} <em>{name.slice(split + 1)}</em>
      </h1>
      <p>
        {slug
          ? catalog[slug].description
          : "A small kit for building, publishing and sharing websites. No sign-up. Everything runs in your browser."}
      </p>
    </header>
  );
}

export default function ToolPage({
  slug,
  children,
  guide,
}: {
  slug: ToolSlug;
  children: React.ReactNode;
  guide: React.ReactNode;
}) {
  return (
    <main className={styles.page}>
      <ToolHeader slug={slug} />
      <div className={styles.workspace}>{children}</div>
      <noscript>Enable JavaScript to use this tool in your browser.</noscript>
      <section className={styles.guide} aria-label="Tips">
        {guide}
      </section>
      <nav aria-label="More free tools" className={styles.more}>
        <Link href="/tools" prefetch={false}>
          All tools <ArrowUpRight size={14} aria-hidden />
        </Link>
        {slugs
          .filter(
            (id) =>
              id !== slug && catalog[id].category === catalog[slug].category,
          )
          .map((id) => (
            <Link key={id} href={"/tools/" + id} prefetch={false}>
              {catalog[id].name} <ArrowUpRight size={14} aria-hidden />
            </Link>
          ))}
      </nav>
    </main>
  );
}
