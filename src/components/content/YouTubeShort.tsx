type YouTubeShortProps = {
  /** YouTube video id, e.g. "6BBkw7LRyn4". */
  id: string;
  /** What the clip shows. Used as the iframe title and the VideoObject name. */
  title: string;
  /** One-sentence description for the VideoObject markup. */
  description: string;
  /** ISO upload date, e.g. "2026-12-05". */
  uploaded: string;
  caption?: string;
};

/**
 * Ken's own vertical YouTube Short, embedded with VideoObject markup.
 *
 * The iframe is lazy-loaded and uses the privacy-enhanced youtube-nocookie
 * host. Props are plain strings because next-mdx-remote drops expression
 * attributes.
 *
 * Usage in MDX:
 *   <YouTubeShort id="..." title="..." description="..." uploaded="2026-12-05" caption="..." />
 */
export function YouTubeShort({ id, title, description, uploaded, caption }: YouTubeShortProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: title,
    description,
    thumbnailUrl: [`https://i.ytimg.com/vi/${id}/hqdefault.jpg`],
    uploadDate: `${uploaded}T00:00:00-05:00`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
    contentUrl: `https://www.youtube.com/shorts/${id}`,
  };
  return (
    <figure className="my-6 max-w-[360px]">
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-md border border-ink-200">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title={title}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full"
        />
      </div>
      {caption && <figcaption className="mt-2 text-sm text-ink-600">{caption}</figcaption>}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </figure>
  );
}
