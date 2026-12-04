/**
 * Homepage hero photo cards — Ken's own projects.
 *
 * TO SWAP IN A FINISHED-PROJECT PHOTO: drop the new image in
 * /public/images/hero/ (about 800px wide is plenty; next/image serves the
 * right size) and change `src`, `alt`, `caption` and `detail` below. The
 * layout, rotation and links need no other change. Keep exactly three
 * entries: the first is the large card, the third is the small one and is
 * hidden on phones.
 *
 * Rules: real photos of Ken's own work only. No stock or AI-generated
 * imagery here.
 */
export type HeroProject = {
  /** Project guide, cost breakdown or firsthand review the card opens. */
  href: string;
  src: string;
  /** Describe what is in the photo, for screen readers and image search. */
  alt: string;
  caption: string;
  detail: string | null;
};

export const heroProjects: readonly [HeroProject, HeroProject, HeroProject] = [
  {
    href: "/advice/refinishing-oak-kitchen-cabinets",
    src: "/images/hero/kens-oak-cabinets-primed.jpg",
    alt: "Ken's oak kitchen cabinets primed white, with the door openings masked in blue tape and plastic and the countertop covered before spraying",
    caption: "Oak cabinets, primed and masked",
    detail: "40 hours of prep before the first coat",
  },
  {
    href: "/advice/diy-subway-tile-backsplash-first-time",
    src: "/images/hero/kens-tile-backsplash-first-rows.jpg",
    alt: "First rows of 3 x 12 marble-look ceramic subway tile on Ken's kitchen backsplash, held in place with blue horseshoe shims next to an open switch box",
    caption: "My first tile backsplash",
    detail: "About 30 sq ft, cut with a $39 saw",
  },
  {
    href: "/advice/refinishing-oak-kitchen-cabinets#the-sprayer-fuji-mini-mite-4-platinum",
    src: "/images/hero/kens-fuji-mini-mite-4-sprayer.jpg",
    alt: "The blue Fuji Mini-Mite 4 Platinum HVLP turbine Ken bought to spray his kitchen cabinets",
    caption: "The sprayer I bought and used",
    detail: null,
  },
];
