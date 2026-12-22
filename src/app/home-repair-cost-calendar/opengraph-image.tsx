import {
  ogSize as size,
  ogContentType as contentType,
  renderArticleOgImage,
} from "@/components/og/ArticleOgImage";

export { size, contentType };
export const alt = "The Home Repair Cost Calendar";

export default function OgImage() {
  return renderArticleOgImage({
    eyebrow: "Home maintenance resource",
    title: "The Home Repair Cost Calendar",
  });
}
