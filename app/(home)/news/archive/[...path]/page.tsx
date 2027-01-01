import { archives } from "@/lib/news";
import { NewsList } from "../../NewsList";
import { notFound } from "next/navigation";

const prefix = "/news/archive/";
type Props = { params: Promise<{ path: string[] }> };

export function generateStaticParams() {
  return Array.from(archives.keys())
    .filter((url) => url.startsWith(prefix))
    .map((url) => ({ path: url.slice(prefix.length).split("/") }));
}

export async function generateMetadata({ params }: Props) {
  const url = prefix + (await params).path.join("/");
  const archive = archives.get(url);
  if (!archive) notFound();
  const page = archive.page > 1 ? ` · Page ${archive.page}` : "";
  return {
    title: `${archive.label} news${page} | Hubert Grzesiak`,
    description: `Read ${archive.topic === "all" ? "AI, GTA 6 and tech" : archive.label} news with links to original sources. Featured story — ${archive.items[0].title}`,
    alternates: { canonical: url },
  };
}

export default async function ArchivePage({ params }: Props) {
  return <NewsList url={prefix + (await params).path.join("/")} />;
}
