import {
  ogSize as size,
  ogContentType as contentType,
  renderArticleOgImage,
} from "@/components/og/ArticleOgImage";
import {
  getAllGlossarySlugs,
  getGlossaryEntry,
  glossaryHeading,
} from "@/content/glossary";
import { getGlossaryLongForm } from "@/content/glossary/long-form";
import { notFound } from "next/navigation";

export { size, contentType };
export const alt = "FixItReal — Home repair glossary";

export function generateStaticParams() {
  return getAllGlossarySlugs().map((slug) => ({ slug }));
}

export default async function OgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getGlossaryEntry(slug);
  if (!entry) notFound();
  return renderArticleOgImage({
    eyebrow: "Home repair glossary",
    title: getGlossaryLongForm(slug)?.heading ?? glossaryHeading(entry),
  });
}
