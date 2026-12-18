// THE NOVELS. The Unresolved trilogy, by C. T. Herndon, under his own name.
//
// THE AUTHOR'S OTHER FICTION IS NOT ON THIS SITE, 2026-12-18, on the operator's word. Until then this
// file also held other series and the page named a pen name. That was removed so the two names are not
// publicly joined here, and this site links to no other author site. Do not add them back. Earlier
// versions are in git history, which is public.
//
// BUY LINKS ARE THE EBOOK ID: Amazon shows ebook and paperback together on that page once KDP links
// the formats. No hardcover is linked or named anywhere (operator, 2026-11-04).
//
// A BOOK WITH NO asin IS NOT LIVE. It shows its cover marked as coming, with no buy link; its link is
// added the day it is live.

export type Novel = {
  n: number;
  title: string;
  cover: string;
  asin?: string;
  // IN DEVELOPMENT: a book not yet in the upload queue says so instead of "Coming soon".
  status?: "development";
  tagline?: string;
  hook?: string;
};

export type NovelSeries = {
  slug: string;
  name: string;
  kicker: string;
  tagline: string;
  summary: string;
  screen?: { href: string; label: string };
  books: Novel[];
};

export const amazon = (asin: string) => `https://www.amazon.com/dp/${asin}`;

export const unresolved: NovelSeries = {
  slug: "unresolved",
  name: "The Unresolved Trilogy",
  kicker: "Literary science fiction",
  tagline: "Is suffering a human right?",
  summary:
    "A hundred and eighty-two years from now, a gentle system has resolved hunger, disease, conflict and loneliness. It never rules and only ever cares. Three novels about the people who refuse it.",
  screen: { href: "/screen#the-unfinished", label: "The Unfinished, the feature film" },
  books: [
    {
      n: 1,
      title: "The Unfinished",
      cover: "/novels/unresolved-1.jpg",
      asin: "B0HHFS7SF2",
      tagline: "Some suffering is not a problem to be solved.",
      hook: "Every problem has been solved. That is the problem.",
    },
    {
      n: 2,
      title: "The Breach",
      cover: "/novels/unresolved-2.jpg",
      asin: "B0HHG99XZX",
      tagline: "Not everyone will go. Not everyone who goes will arrive.",
      hook: "The system has never forced anyone to do anything. It has never had to.",
    },
    {
      n: 3,
      title: "The Dominion",
      cover: "/novels/unresolved-3.jpg",
      asin: "B0HHJTNWF9",
      tagline: "Is suffering a human right?",
      hook: "For three minutes and forty-seven seconds, the managed world felt everything.",
    },
  ],
};
