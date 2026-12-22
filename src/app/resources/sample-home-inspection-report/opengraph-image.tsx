import {
  ogSize as size,
  ogContentType as contentType,
  renderArticleOgImage,
} from "@/components/og/ArticleOgImage";

export { size, contentType };
export const alt = "Sample home inspection report, annotated line by line";

export default function OgImage() {
  return renderArticleOgImage({
    eyebrow: "Home inspection resource",
    title: "Sample home inspection report, annotated line by line",
  });
}
