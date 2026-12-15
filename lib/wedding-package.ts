// The Saturday wedding package, as written in the venue letter Christy sent
// on Dec 9, 2026. Every line here is in that letter. The letter's price,
// deposit and baker lines were blacked out by the venue. On Dec 10, 2026
// Christy asked (via Dave) for the starting price to be shown up front:
// packages start at $8,500. Exact pricing is still shared on inquiry.
// Dec 15, 2026: lined up with Christy's pricing guide (via Dave): up to 200
// guests, packages start at $8,500, $3,000 deposit. Dave said "Cut both":
// the wedding cake line and the 1 hour rehearsal line are removed.
// Change these only from something the venue has confirmed.

export type PackageGroup = {
  title: string;
  items: { text: string; href?: string }[];
};

export const PACKAGE_NAME = "Saturday Wedding Package";

/** Starting price, per Christy via Dave, Dec 10, 2026. */
export const PACKAGE_STARTING_PRICE = "$8,500";

/** Deposit, per Christy's pricing guide via Dave, Dec 15, 2026. */
export const PACKAGE_DEPOSIT = "$3,000";

/** The three facts the teasers lead with. */
export const PACKAGE_HIGHLIGHTS = [
  { value: "9am–10pm", label: "Wedding day access" },
  { value: "Up to 200", label: "Guests" },
  { value: "4", label: "Ceremony sites" },
] as const;

export const PACKAGE_INCLUDES: PackageGroup[] = [
  {
    title: "Your Day",
    items: [
      { text: "Wedding day/Saturday day access from 9:00am to 10:00pm" },
      { text: "Host up to 200 guests" },
      { text: "Use of the property for an engagement photo session" },
    ],
  },
  {
    title: "The Spaces",
    items: [
      { text: "Choose from 4 ceremony sites" },
      { text: "Open Air Chapel", href: "/chapel" },
      {
        text: "Luxurious bridal suite with 3 hair and makeup stations, kitchen area and large bathroom",
        href: "/bridal-suite",
      },
      {
        text: "Groom's lodge, a rustic lodge-style retreat with kitchen, deluxe game room and large bathroom",
        href: "/grooms-lodge",
      },
    ],
  },
  {
    title: "The Details",
    items: [
      { text: "Assortment of round tables and farmhouse tables with beautiful cross back chairs" },
      { text: "Custom white bar" },
    ],
  },
  {
    title: "Your Team",
    items: [
      { text: "Month of wedding coordinator and venue coordinator" },
      { text: "Parking attendants with 2 golf carts to assist guests" },
    ],
  },
];

export const PACKAGE_FAQ: { q: string; a: string }[] = [
  {
    q: "How much is the Saturday wedding package?",
    a: "Packages start at $8,500, with a $3,000 deposit. Please fill out our inquiry form for exact pricing and availability, or to schedule a walk-through.",
  },
  {
    q: "What hours do we have the venue?",
    a: "On your wedding day (Saturday) you have the property from 9:00am to 10:00pm.",
  },
  {
    q: "How many guests can we invite?",
    a: "Every rental hosts up to 200 guests.",
  },
  {
    q: "Is the reception barn air-conditioned?",
    a: "Yes. The barn has 7,200 square feet of air-conditioned space, and it can easily be converted into open air if the season allows.",
  },
  {
    q: "Is there a deposit?",
    a: "Yes. There is a $3,000 deposit.",
  },
];
