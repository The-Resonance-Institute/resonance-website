// LISTEN, 2026-11-20, on the operator's word: Books I to III of A Living Philosophy are on YouTube,
// read aloud in full on the A Living Philosophy channel (@CTHerndon), one playlist per book. Read by
// /resonance/book/[slug], /resonance/trilogy/[slug] and /resonance, so a book is offered to listen to
// only where it has an entry here.
//
// EACH PLAYLIST WAS CHECKED ON 2026-11-20 before it went in: every episode public, playable and on
// the channel, numbered in order with none missing. The runtime is the episodes added up, rounded.
//
// TO ADD A BOOK, add its entry below with its book number, and every page above picks it up.
//
// WORDING. "Read aloud in full" is the channel's own phrase. This is not a publication claim, and
// tests/test_books_first.py still forbids saying the series is, or will be, published.

export const LISTEN_CHANNEL = "https://www.youtube.com/@CTHerndon";

export type Listening = {
  n: number;
  href: string;
  episodes: number;
  runtime: string;
};

export const listening: Listening[] = [
  {
    n: 1,
    href: "https://www.youtube.com/playlist?list=PLAkst-twvNTI",
    episodes: 24,
    runtime: "about nine hours",
  },
  {
    n: 2,
    href: "https://www.youtube.com/playlist?list=PLLBmJYPVzVP8",
    episodes: 30,
    runtime: "about nine and a half hours",
  },
  {
    n: 3,
    href: "https://www.youtube.com/playlist?list=PLTwB6m0hxgTY",
    episodes: 28,
    runtime: "about eight and a half hours",
  },
  // BOOKS IV TO XII, 2026-11-28: the whole series is on the channel now, one public playlist per
  // book. Each was checked the same day the way a visitor sees it: every episode listed, playable,
  // and numbered "(Book N, Episode n)" from 1 with none missing or out of order. Book XII's playlist
  // is new (PLd3kKYKTaqA8); Book XI's grew to 33 episodes.
  {
    n: 4,
    href: "https://www.youtube.com/playlist?list=PLR5PYI85muJg",
    episodes: 21,
    runtime: "about seven hours",
  },
  {
    n: 5,
    href: "https://www.youtube.com/playlist?list=PLbsPrIsdC7HA",
    episodes: 28,
    runtime: "about nine hours",
  },
  {
    n: 6,
    href: "https://www.youtube.com/playlist?list=PLKwCvIAo2cto",
    episodes: 35,
    runtime: "about ten and a half hours",
  },
  {
    n: 7,
    href: "https://www.youtube.com/playlist?list=PLbkgiq1akiL8",
    episodes: 36,
    runtime: "about eleven and a half hours",
  },
  {
    n: 8,
    href: "https://www.youtube.com/playlist?list=PLF-TDvQjkaQY",
    episodes: 30,
    runtime: "about nine hours",
  },
  {
    n: 9,
    href: "https://www.youtube.com/playlist?list=PLfVCDpoSIt2E",
    episodes: 29,
    runtime: "about eight and a half hours",
  },
  {
    n: 10,
    href: "https://www.youtube.com/playlist?list=PLWOkUNRrAdZI",
    episodes: 29,
    runtime: "about ten hours",
  },
  {
    n: 11,
    href: "https://www.youtube.com/playlist?list=PLXl0FQbh5bEw",
    episodes: 33,
    runtime: "about nine and a half hours",
  },
  {
    n: 12,
    href: "https://www.youtube.com/playlist?list=PLd3kKYKTaqA8",
    episodes: 27,
    runtime: "about nine and a half hours",
  },
];

export const listeningFor = (n: number) => listening.find((l) => l.n === n);
