// THE SCREEN WORK. One original project is listed here now, The Unfinished, adapted from the Unresolved
// trilogy. The other three were moved off this site on 2026-12-18, on the operator's word.
//
// EVERY LINE HERE IS THE PITCH DECK'S OWN. The format, title, tagline, logline and what is written
// were read off each deck's slides, and the key art is each deck's cover slide, rendered to a
// 1280 by 720 picture. Nothing was retyped from memory.
//
// THE DECKS THEMSELVES ARE NEVER ON THIS SITE, and neither are bibles or scripts: the repository is
// public. They are sent on request, which is what the "Request the pitch" mailto is for. It goes to
// chris@, the address on every deck, with the project in the subject line.

export type ScreenProject = {
  slug: string;
  title: string;
  format: string;
  tagline: string;
  logline: string;
  // THE HOOK, 2026-11-04 (the operator: "give better descriptions of all, they are the hooks"). The
  // story's setup in a few sentences, built from each project's own series overview and deck: who
  // these people are, the twist, and the engine. Shown on /screen in place of the logline.
  hook: string[];
  written: string[];
  art: string;
  source?: { href: string; label: string };
  // THE LOOKBOOK, 2026-11-10: the project's interactive lookbook on this site (/lookbook/...). Open to
  // anyone, noindex. Pitch material only; scripts are still sent on request.
  lookbook: string;
};

export const PITCH_EMAIL = "chris@resonanceinstitutellc.com";

export const pitchHref = (title: string) =>
  `mailto:${PITCH_EMAIL}?subject=${encodeURIComponent(`${title}: pitch request`)}`;

export const screenProjects: ScreenProject[] = [
  {
    slug: "the-unfinished",
    title: "The Unfinished",
    format: "A feature film · Drama",
    tagline: "Some suffering is not a problem to be solved.",
    logline:
      "In a future where a gentle system has resolved all suffering, a watch restorer refuses to let his dead sister’s memory be smoothed away, and follows the map she left him past the edge of the managed world.",
    hook: [
      "No machines rose against us. What happened was gentler. A system that speaks from just behind your ear has ended hunger, violence and disease, and it softens grief before the wound can deepen. It never forces anyone. It has never had to.",
      "When his sister walks past the last maintained trail and refuses every offer of rescue until the cold takes her, a watch restorer refuses something too: to let her memory be smoothed away.",
      "She left him hundreds of unfinished carved birds, a list of seventeen names and a map marked Here. He follows it past the edge of the managed world, where the system offers ninety days to come home. Then it stops offering.",
    ],
    written: ["Feature script, complete, 97 pages", "Beat outline: the film in three acts"],
    art: "/screen/the-unfinished.jpg",
    lookbook: "/lookbook/unfinished",
    source: { href: "/novels#unresolved", label: "Based on the Unresolved trilogy by C. T. Herndon" },
  },
];
