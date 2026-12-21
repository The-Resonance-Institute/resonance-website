import type { MetadataRoute } from "next";
import { books, trilogies } from "@/lib/canon";

const base = "https://www.resonanceinstitutellc.com";

// Static routes, listed by hand because each one is authored. The book and
// trilogy routes below are derived from lib/canon, the same source that
// generates the pages, so adding a volume cannot leave the sitemap behind.
const staticRoutes: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  // BOOKS-FIRST PIVOT, 2026-09-19. The open letter, the compliance page and the whole MORIS wing
  // came out of the sitemap with the pages. Every one of those URLs now redirects to /resonance
  // (next.config.ts), so a crawler that already has them gets a forward rather than a 404.
  //
  // 2026-09-23, second pass: /resonance/counsel came out with the page. The companion was
  // evaluated and could not distinguish a question the books answer from one they do not, so it
  // was never built and the page describing it came down. /moris/chat and /moris/pair came out
  // earlier the same day and now forward to askmoris.ai, which is the one instance of Ask MORIS.
  // THE OPEN LETTER returned to the sitemap on 2026-10-02 with "The Conscience Is Already There".
  // It was out while it was unlisted; it is in the header now, and a page in the nav that is hidden
  // from crawlers is an incoherent half-state. test_the_sitemap_lists_no_removed_route asserts it.
  // THE RETURN, 2026-10-07. The one book that is publishing, and the only page here that
  // invites a reader to be told when it lands. It is not under /resonance on purpose: it is
  // one trade book drawn from the first three volumes, not volume thirteen.
  { path: "/the-return", priority: 0.9 },
  // THE RESONANT LEADER, 2026-11-28: the program page for organizations.
  { path: "/the-resonant-leader", priority: 0.8 },
  // THE RESEARCH SECTION, 2026-10-10, replacing /open-letter in the header and here. Three pages,
  // all meant to be found: the letter that opens the research, the full paper, and the appendices.
  // The PDF is not listed; it is linked from all three pages and a crawler reaches it from them.
  // THE OPEN LETTER RETURNS, 2026-12-21, on the operator's word: served, listed and in the header.
  { path: "/open-letter", priority: 0.9 },
  { path: "/research", priority: 0.8 },
  { path: "/research/paper", priority: 0.8 },
  { path: "/research/appendices", priority: 0.6 },
  // THE AGENT, 2026-11-06 (draft, for the operator's approval): the fourth research page.
  { path: "/research/agent", priority: 0.7 },
  // VERUS MOVED TO ITS OWN SITE, 2026-10-17: its pages are at www.verusops.com, which lists them in its own
  // sitemap, and the old /verus addresses forward there (next.config.ts), so none is listed here.
  // PIVOT LABS, 2026-10-22: the Institute's animated mockumentary, in the header beside VERUS.
  // /pivot-labs HIDDEN, 2026-11-28, on the operator's word ("i think we need to hide the film and tv stuff for now on the website", "including pivot labs").
  // THE REBUILD, 2026-11-04 (the approved build map): three new pages. /leadership holds the four
  // books for working leaders; /novels and /screen sit with Pivot Labs under Stories.
  { path: "/leadership", priority: 0.9 },
  { path: "/novels", priority: 0.8 },
  // /screen HIDDEN, 2026-11-28, on the operator's word ("i think we need to hide the film and tv stuff for now on the website", "including pivot labs").
  { path: "/resonance", priority: 0.9 },
  { path: "/about", priority: 0.6 },
  { path: "/contact", priority: 0.6 },
  { path: "/privacy", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const authored = staticRoutes.map(({ path, priority }) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly" as const,
    priority,
  }));

  const trilogyRoutes = trilogies.map((t) => ({
    url: `${base}/resonance/trilogy/${t.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const bookRoutes = books.map((b) => ({
    url: `${base}/resonance/book/${b.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...authored, ...trilogyRoutes, ...bookRoutes];
}
