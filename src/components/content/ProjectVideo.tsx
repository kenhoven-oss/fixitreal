import { env } from "@/lib/env";

type ProjectVideoProps = {
  /** Folder inside /public/videos and /public/images/projects. */
  project: string;
  /** File name (no extension). Poster is `<file>-poster.jpg` in the image folder. */
  file: string;
  /** Short description, used as the accessible label. */
  label: string;
  caption?: string;
  /**
   * ISO date the clip was first published on the site, e.g. "2026-11-28".
   * When set, the figure also carries VideoObject markup so search engines
   * can treat the clip as a video. Leave it off if the date is not known:
   * a guessed uploadDate is worse than no markup.
   */
  uploaded?: string;
};

/**
 * Short, silent first-hand project clip. Nothing downloads until the reader
 * presses play (preload="none"), so it does not cost page speed.
 *
 * Usage in MDX:
 *   <ProjectVideo project="oak-cabinets" file="grain-filling" label="..." caption="..." uploaded="2026-11-28" />
 */
export function ProjectVideo({ project, file, label, caption, uploaded }: ProjectVideoProps) {
  const jsonLd = uploaded
    ? {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: label,
        description: caption ?? label,
        thumbnailUrl: [`${env.siteUrl}/images/projects/${project}/${file}-poster.jpg`],
        uploadDate: `${uploaded}T00:00:00-05:00`,
        contentUrl: `${env.siteUrl}/videos/${project}/${file}.mp4`,
      }
    : null;
  return (
    <figure className="my-6 max-w-[360px]">
      <video
        controls
        muted
        playsInline
        preload="none"
        aria-label={label}
        poster={`/images/projects/${project}/${file}-poster.jpg`}
        className="w-full h-auto rounded-md border border-ink-200"
      >
        <source src={`/videos/${project}/${file}.mp4`} type="video/mp4" />
      </video>
      {caption && <figcaption className="mt-2 text-sm text-ink-600">{caption}</figcaption>}
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      )}
    </figure>
  );
}
