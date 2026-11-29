type ProjectVideoProps = {
  /** Folder inside /public/videos and /public/images/projects. */
  project: string;
  /** File name (no extension). Poster is `<file>-poster.jpg` in the image folder. */
  file: string;
  /** Short description, used as the accessible label. */
  label: string;
  caption?: string;
};

/**
 * Short, silent first-hand project clip. Nothing downloads until the reader
 * presses play (preload="none"), so it does not cost page speed.
 *
 * Usage in MDX:
 *   <ProjectVideo project="oak-cabinets" file="grain-filling" label="..." caption="..." />
 */
export function ProjectVideo({ project, file, label, caption }: ProjectVideoProps) {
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
    </figure>
  );
}
