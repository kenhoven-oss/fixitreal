import Image from "next/image";

type ProjectPhotoProps = {
  /** Folder inside /public/images/projects. */
  project: string;
  /** File name inside that folder (no extension). */
  file: string;
  alt: string;
  caption?: string;
};

/**
 * First-hand project photo for articles documenting Ken's own work.
 *
 * All project photos are exported at 1200x1600 (portrait, EXIF stripped),
 * so the intrinsic size is fixed here. Props are plain strings because
 * next-mdx-remote drops expression attributes.
 *
 * Usage in MDX:
 *   <ProjectPhoto project="oak-cabinets" file="01-before" alt="..." caption="..." />
 */
export function ProjectPhoto({ project, file, alt, caption }: ProjectPhotoProps) {
  return (
    <figure className="my-6 max-w-[480px]">
      <Image
        src={`/images/projects/${project}/${file}.jpg`}
        alt={alt}
        width={1200}
        height={1600}
        sizes="(max-width: 520px) 100vw, 480px"
        className="w-full h-auto rounded-md border border-ink-200"
      />
      {caption && <figcaption className="mt-2 text-sm text-ink-600">{caption}</figcaption>}
    </figure>
  );
}
