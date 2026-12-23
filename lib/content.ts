export const campaignPhotos = [
  {
    src: "/assets/images/06-Wide-desert-drive.jpg",
    label: "01 · The arrival",
    title: "THE QUIET ARRIVAL",
    alt: "Mercedes-Maybach EQS SUV on a wide desert road at golden hour",
  },
  {
    src: "/assets/images/04-Desert-driving-front-three-quarter.jpg",
    label: "02 · The journey",
    title: "The world, at a gentler pace.",
    alt: "Mercedes-Maybach EQS SUV moving along a desert road",
  },
  {
    src: "/assets/images/07-Grille-detail.jpg",
    label: "03 · The details",
    title: "Nothing needs to shout.",
    alt: "Close view of the Mercedes-Maybach EQS SUV hood star, grille brightwork and headlamp",
  },
  {
    src: "/assets/images/12-Rear-passenger-seating.jpg",
    label: "04 · The experience",
    title: "Room to return to yourself.",
    alt: "Passengers in the rear cabin of a Mercedes-Maybach EQS SUV",
  },
  {
    src: "/assets/images/14-Passenger-door-arrival.jpg",
    label: "05 · The reveal",
    title: "Arrive as yourself.",
    alt: "Passenger standing beside the rear of a Mercedes-Maybach EQS SUV at dusk",
  },
  {
    src: "/assets/images/15-Front-hero-at-dusk.jpg",
    label: "06 · The signature",
    title: "The quiet stays with you.",
    alt: "Front hero portrait of a Mercedes-Maybach EQS SUV at dusk",
  },
];

export const modules = [
  { id: "brand-dna", number: "01", name: "Brand DNA Intelligence", short: "The principles behind every expression.", icon: "◌" },
  { id: "audience", number: "02", name: "Audience & Cultural Intelligence", short: "Human context, held with care.", icon: "◍" },
  { id: "creative-strategy", number: "03", name: "Creative Strategy Intelligence", short: "A clear bridge from truth to idea.", icon: "⌁" },
  { id: "creative-direction", number: "04", name: "Creative Direction Studio", short: "Explore the feeling before the frame.", icon: "✳" },
  { id: "campaign-engine", number: "05", name: "Campaign Engineering Engine", short: "From story architecture to production.", icon: "⟡" },
  { id: "evaluation", number: "06", name: "Brand & Creative Evaluation", short: "A conversation made visible.", icon: "◎" },
  { id: "experience-performance", number: "07", name: "Experience & Performance Intelligence", short: "Connect the story to the journey.", icon: "↗" },
];

export const campaignStatement =
  "True luxury isn't about making an entrance. It's about how you feel when you arrive.";

export const initialOutputs = [
  {
    id: "quiet-space",
    title: "A room of your own",
    category: "Human truth",
    body: "A quieter environment can make the moments between destinations feel like time that belongs to you.",
    status: "In review" as const,
  },
  {
    id: "arrival",
    title: "Arrive as yourself",
    category: "Campaign line",
    body: campaignStatement,
    status: "Draft" as const,
  },
];

export type ModuleId = (typeof modules)[number]["id"];
