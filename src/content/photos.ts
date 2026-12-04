/**
 * Photos supplied by the business (December 2026). These are illustrative
 * images, not photos of our own participants or staff, so captions and alt
 * text describe the scene only. Swap in real, consented photos when available
 * by replacing the files in /public/photos (keep a 2:3 or 4:5 portrait crop).
 */
export type Photo = { src: string; alt: string };

export const homePhotos = {
  hero: { src: "/photos/home-hero.webp", alt: "A young boy in a wheelchair laughing outdoors in the golden late-afternoon sun" },
  whyUs: { src: "/photos/why-us.webp", alt: "A young woman and an older woman sharing a cup of tea and a laugh on the couch at home" },
} satisfies Record<string, Photo>;

export const servicePhotos: Record<string, { hero: Photo; day: Photo }> = {
  "personal-care-and-daily-living": {
    hero: { src: "/photos/personal-care.webp", alt: "A support worker and an older woman cooking together at the stove" },
    day: { src: "/photos/personal-care-day.webp", alt: "A support worker helping a young girl choose clothes, both smiling" },
  },
  "household-tasks-and-gardening": {
    hero: { src: "/photos/household.webp", alt: "Two women planting seedlings together in a garden bed" },
    day: { src: "/photos/household-day.webp", alt: "A support worker and a young woman folding laundry together" },
  },
  "community-participation": {
    hero: { src: "/photos/community.webp", alt: "A man laughing with a friend at a café table" },
    day: { src: "/photos/community-day.webp", alt: "Fans cheering in the stands at a match, including a wheelchair user" },
  },
  "innovative-community-participation": {
    hero: { src: "/photos/innovative.webp", alt: "A man in a wheelchair painting a colourful community mural with a support worker" },
    day: { src: "/photos/innovative-day-creative.webp", alt: "A small group around a table planning a creative project: a woman in a wheelchair painting, a support worker, and friends with a camera and laptop" },
  },
  "daily-living-and-life-skills": {
    hero: { src: "/photos/life-skills.webp", alt: "A man chopping vegetables in a kitchen while a support worker encourages him" },
    day: { src: "/photos/life-skills-day.webp", alt: "A young person paying at a supermarket self-checkout with a support worker beside them" },
  },
  "travel-and-transport": {
    hero: { src: "/photos/travel.webp", alt: "A support worker helping a woman in a wheelchair into an accessible van" },
    day: { src: "/photos/travel-day.webp", alt: "A support worker and a woman in a wheelchair waiting at a city tram stop" },
  },
  "group-centre-activities": {
    hero: { src: "/photos/group-centre.webp", alt: "An older woman laughing as she paints during a group art session" },
    day: { src: "/photos/group-centre-day.webp", alt: "A support worker and a boy cooking a colourful meal together" },
  },
  // Illustrative: reuses supplied photos until photos for these services arrive.
  "supported-independent-living": {
    hero: { src: "/photos/household-day.webp", alt: "A support worker and a young woman folding laundry together at home" },
    day: { src: "/photos/personal-care.webp", alt: "A support worker and an older woman cooking together at the stove" },
  },
  "daily-tasks-in-shared-living": {
    hero: { src: "/photos/life-skills.webp", alt: "A man chopping vegetables in a kitchen while a support worker encourages him" },
    day: { src: "/photos/household.webp", alt: "Two women planting seedlings together in a garden bed" },
  },
  "life-transition-support": {
    hero: { src: "/photos/life-skills-day.webp", alt: "A young person paying at a supermarket self-checkout with a support worker beside them" },
    day: { src: "/photos/travel-day.webp", alt: "A support worker and a woman in a wheelchair waiting at a city tram stop" },
  },
};
