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
  return {
    title: `${archive.label} news · Page ${archive.page} | Hubert Grzesiak`,
    description: archive.items[0].summary,
    alternates: { canonical: url },
  };
}

export default async function ArchivePage({ params }: Props) {
  return <NewsList url={prefix + (await params).path.join("/")} />;
}
