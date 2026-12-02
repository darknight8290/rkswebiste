/* =========================================
   SERVICE PAGE PHOTOS
   Photos are split into groups so each
   section of the Services page uses its own.
========================================= */

const CLOUD = "https://res.cloudinary.com/k2adrkfy/image/upload";

/* ---------- 1. HERO (top of page, 2 photos) ---------- */

export const serviceHeroImages = [
  {
    src: `${CLOUD}/v1796025340/WhatsApp_Image_2026-09-04_at_19.54.13.jpg`,
    alt: "Royal Kings Security personnel standing together outside a building",
    label: "Our Security Team",
  },
  {
    src: `${CLOUD}/v1796025351/WhatsApp_Image_2026-09-04_at_19.54.19.jpg`,
    alt: "Security personnel welcoming guests at a wedding celebration",
    label: "Wedding Guest Welcome",
  },
];

/* ---------- 2. INTRO "More than security" (3 photos) ---------- */

export const serviceIntroImages = [
  {
    src: `${CLOUD}/v1796025334/WhatsApp_Image_2026-09-04_at_19.54.11.jpg`,
    alt: "Two uniformed security personnel at an entrance",
    label: "On-Site Presence",
  },
  {
    src: `${CLOUD}/v1796105484/IMG-20260908-WA0040.jpg`,
    alt: "Traditional hospitality staff member beside a vintage car",
    label: "Traditional Hospitality",
  },
  {
    src: `${CLOUD}/v1796105476/IMG-20260908-WA0044.jpg`,
    alt: "Traditional uniformed staff member at a jewellery store entrance",
    label: "Retail Entrance",
  },
];

/* ---------- 3. FIELD GALLERY (animated rows) ---------- */

// Row 1 — teams, deployments and events
export const serviceGalleryRowOne = [
  {
    src: `${CLOUD}/v1796025339/WhatsApp_Image_2026-09-04_at_19.54.12.jpg`,
    alt: "Two Royal Kings Security personnel in uniform",
    label: "Professional Personnel",
  },
  {
    src: `${CLOUD}/v1796025337/WhatsApp_Image_2026-09-04_at_19.54.12_2.jpg`,
    alt: "Royal Kings Security team outside a building",
    label: "Team Deployment",
  },
  {
    src: `${CLOUD}/v1796025336/WhatsApp_Image_2026-09-04_at_19.54.12_1.jpg`,
    alt: "Uniformed security team standing in formation",
    label: "Security Team",
  },
  {
    src: `${CLOUD}/v1796025332/WhatsApp_Image_2026-09-04_at_19.48.41_2.jpg`,
    alt: "Three security personnel standing outdoors",
    label: "Field Team",
  },
  {
    src: `${CLOUD}/v1796025333/WhatsApp_Image_2026-09-04_at_19.48.42.jpg`,
    alt: "Security personnel near a heritage stone staircase",
    label: "Venue Support",
  },
  {
    src: `${CLOUD}/v1796025330/WhatsApp_Image_2026-09-04_at_19.48.41_1.jpg`,
    alt: "Uniformed security personnel standing together",
    label: "Team Coordination",
  },
  {
    src: `${CLOUD}/v1796025349/WhatsApp_Image_2026-09-04_at_19.54.19_1.jpg`,
    alt: "Royal Kings Security personnel arranged at a wedding entrance",
    label: "Event Presence",
  },
  {
    src: `${CLOUD}/v1796025346/WhatsApp_Image_2026-09-04_at_19.54.17.jpg`,
    alt: "Security team welcoming wedding guests",
    label: "Event Security",
  },
];

// Row 2 — hospitality, hotels and retail
export const serviceGalleryRowTwo = [
  {
    src: `${CLOUD}/v1796105482/IMG-20260908-WA0037.jpg`,
    alt: "Traditional hospitality staff member at a venue",
    label: "Guest Experience",
  },
  {
    src: `${CLOUD}/v1796105480/IMG-20260908-WA0036.jpg`,
    alt: "Hospitality staff member beside a vintage car",
    label: "Hospitality Support",
  },
  {
    src: `${CLOUD}/v1796105480/IMG-20260908-WA0034.jpg`,
    alt: "Three personnel in black uniforms",
    label: "Specialised Team",
  },
  {
    src: `${CLOUD}/v1796105479/IMG-20260908-WA0033.jpg`,
    alt: "Staff member and uniformed personnel at an event venue",
    label: "Venue Assistance",
  },
  {
    src: `${CLOUD}/v1796105479/IMG-20260908-WA0032.jpg`,
    alt: "Traditional hospitality staff member at a hotel entrance",
    label: "Hotel Welcome",
  },
  {
    src: `${CLOUD}/v1796105477/IMG-20260908-WA0046.jpg`,
    alt: "Security personnel assisting in a hotel lobby",
    label: "Hotel & Guest Support",
  },
  {
    src: `${CLOUD}/v1796105476/IMG-20260908-WA0043.jpg`,
    alt: "Uniformed staff member at a retail store entrance",
    label: "Retail Presence",
  },
  {
    src: `${CLOUD}/v1796105475/IMG-20260908-WA0042.jpg`,
    alt: "Close view of a traditional uniformed hospitality staff member",
    label: "Professional Presentation",
  },
];

// Every photo together (kept for any other page that still needs the full list)
const serviceShowcaseData = [
  ...serviceHeroImages,
  ...serviceIntroImages,
  ...serviceGalleryRowOne,
  ...serviceGalleryRowTwo,
];

export default serviceShowcaseData;