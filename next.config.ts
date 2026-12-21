import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // /moris/shift is a generated static page, not a React route. Every figure on it is produced by
  // the MORIS runtime and written by a generator, so hand-porting it into the site's components
  // would let a number be typed rather than derived -- the one failure that page exists to disprove.
  // It is served from public/ so its stylesheet stays fully isolated from the site's globals, and
  // rewritten here so the URL has no .html on it.
  // /moris/chat is a generated static page, not a React route. It is served from public/ so its
  // stylesheet stays fully isolated from the site's globals, and rewritten here so the URL has no
  // .html on it. ADDING THE FILE IS NOT ADDING THE PAGE: a generated page shipped once without its
  // entry here, answered 200 at the .html path and 404 at the clean one, and the deploy reported
  // success throughout.
  //
  // The shift, judge and pair rewrites were removed in the books-first pivot (2026-09-19) along
  // with the pages themselves; both are under archive/site-2026-09-19/ and the tag
  // pre-books-pivot-2026-09-19.
  async rewrites() {
    return [
    ];
  },

  // A SHARED EXCHANGE carries noindex as a HEADER as well as in its metadata. The meta tag covers
  // a crawler that parses the page; the header covers everything else that fetches the URL. The
  // first live verification (2026-09-08) found the tag present and the header empty. This route
  // only: the person consented to a public link, not to an indexed one.
  // The unlisted deck. Never linked from any page, never in the sitemap, reachable by direct link
  // only, and kept across the books-first pivot because that link is live in outreach already sent.
  async headers() {
    return [
      // A SHARED EXCHANGE carries noindex as a HEADER as well as in its metadata. The meta tag
      // covers a crawler that parses the page; the header covers everything else that fetches the
      // URL. The first live verification (2026-09-08) found the tag present and the header empty.
      // This route only: the person consented to a public link, not to an indexed one.
      {
        source: "/moris/pair/:id",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      // Documents shared by direct link only (the investor deck), never linked from the site and never
      // in the sitemap. Unlisted, not secret: the repository is public.
      {
        source: "/d/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      // The open letter's noindex headers came off on 2026-10-02. It is in the header nav now and
      // meant to be found, which is the reverse of the arrangement they enforced.
    ];
  },

  // Book VIII was retitled from "The Two Clocks of Leadership" to "The Two
  // Clocks", so its route changed with it. The old path was live and is in the
  // sitemap Google has already crawled, so it redirects permanently rather than
  // going dark. Retire this entry only once the old URL stops being requested.
  async redirects() {
    return [
      // THREE FILM AND TV PROJECTS LEFT THIS SITE, 2026-12-18. Their old lookbook addresses go to /screen here, never to
      // the other site: a redirect would publicly tie the two together. TEMPORARY, like every redirect in this file.
      {
        source: "/lookbook/:project(aegis|alcott|alma-mater)",
        destination: "/screen",
        permanent: false,
      },
      // VERUS IS BACK ON THIS SITE, 2026-11-25, on the operator's word (its first pilot is agreed, so it no longer
      // needs to be kept apart): the header, the front page and About link to www.verusops.com again, and every
      // old /verus address forwards there, to its own page where one exists. TEMPORARY, like every redirect here.
      {
        source: "/verus",
        destination: "https://www.verusops.com",
        permanent: false,
      },
      {
        source: "/verus/:page(what-its-for|how-it-works|inside|evidence|pricing|see-it)",
        destination: "https://www.verusops.com/:page",
        permanent: false,
      },
      {
        source: "/verus/:path*",
        destination: "https://www.verusops.com",
        permanent: false,
      },
      {
        source: "/resonance/book/the-two-clocks-of-leadership",
        destination: "/resonance/book/the-two-clocks",
        permanent: true,
      },
      // Book IX is "The Eras of Civilizations", plural, on the operator's word (2026-11-28), matching
      // its YouTube playlist. The singular path was live and in the sitemap, so it forwards for good.
      {
        source: "/resonance/book/the-eras-of-civilization",
        destination: "/resonance/book/the-eras-of-civilizations",
        permanent: true,
      },
      // BOOKS-FIRST PIVOT, 2026-09-19. The open letter, the compliance page and the MORIS wing were
      // removed and archived. Google has crawled all of these, so they forward to the series rather
      // than going dark across fifteen paths at once. TEMPORARY, every one of them: the material is
      // archived rather than retired, and a permanent redirect is cached by browsers past any
      // change of mind. If any of it comes back, these entries come out.
      //
      // /moris/chat and /moris/pair ARE here now (2026-09-23): they forward to askmoris.ai rather
      // than to the series, because the live thing they demonstrated is there. The wildcard below
      // no longer spares them. It still has to spare /moris/pair/:id, the shared-exchange route, or
      // every link anyone has shared would forward away from their own exchange.
      // /open-letter itself is NOT redirected: it is served, and it now serves the current letter.
      //
      // THE FIRST LETTER'S PDF, 2026-10-02. "We Built the Intelligence" was archived and replaced by
      // "The Conscience Is Already There" at the same URL. Its PDF filename went out in a great deal
      // of outreach, so that exact file path forwards to the new letter rather than going dark. The
      // operator's ruling was that weeks had passed and the story had changed, so an old link should
      // arrive at what the Institute says now. Temporary, like every redirect here: the first letter
      // is archived rather than destroyed, and a permanent redirect outlives a change of mind.
      // THE RESEARCH SECTION REPLACES THE OPEN LETTER, 2026-10-10. The letter was one signed
      // argument; the research report is the evidence behind it, so /research is where an old
      // letter link should now arrive. Both letters are archived under archive/, as before.
      //
      // ONE HOP, NOT TWO. The first letter's PDF used to forward to /open-letter, which would now
      // forward again. Its destination is retargeted straight to /research instead, and the
      // wildcard below catches the second letter's PDF and anything else ever indexed under that
      // path. A chain of redirects loses crawlers and looks like a site nobody maintains.
      //
      // TEMPORARY, like every redirect in this file. The material is superseded, not destroyed,
      // and a permanent redirect is cached in browsers past any change of mind.
      {
        // THE LETTER IS SERVED AGAIN, 2026-12-21: /open-letter is a page, so every older letter address
        // (both PDFs, /letter) forwards to it in one hop. The wildcard is :path+ and not :path*,
        // because :path* also matches the bare address and would redirect the page to itself.
        source: "/open-letter/We-Built-the-Intelligence-Open-Letter.pdf",
        destination: "/open-letter",
        permanent: false,
      },
      {
        source: "/open-letter/:path+",
        destination: "/open-letter",
        permanent: false,
      },
      // THE MANUSCRIPTS PAGE WAS MERGED INTO /resonance, 2026-10-07. The site had two pages
      // saying overlapping things about one body of work, and the header offered two doors into
      // it. This URL is indexed and was in the sitemap, so it forwards rather than going dark.
      // TEMPORARY, against the usual instinct for a merge: the operator is mid-restructure and has
      // already said a standalone page comes back later, and a permanent redirect is cached in
      // browsers past a change of mind.
      {
        source: "/resonance/series",
        destination: "/resonance",
        permanent: false,
      },
      // /letter is the short form people were told to type. Retargeted to /research on 2026-10-10
      // with the rest, so it lands in one hop rather than bouncing through the retired letter.
      {
        source: "/letter",
        destination: "/open-letter",
        permanent: false,
      },
      // THE GRAMMAR OF GOD TRILOGY, removed from all forward-facing series information on
      // 2026-09-22 by operator ruling. The Canon is twelve volumes. The manuscripts and the
      // copyright are unaffected and it remains a follow-on after the twelve are in the world, but
      // it does not appear anywhere a reader can see.
      //
      // These four routes were live and in the sitemap, so they forward rather than going dark.
      // TEMPORARY, like the pivot's redirects: the material is withheld, not retired.
      // THE FIRST TRILOGY IS RESONANCE AGAIN, 2026-11-20, on the operator's word: "it should be called
      // the Resonance trilogy not the tuning trilogy". It was Resonance, then Presence (until
      // 2026-10-07), then Tuning, and now Resonance, the name the A Living Philosophy channel uses.
      // /resonance/trilogy/resonance is the page again. The two retired paths, /tuning and
      // /presence, were live and indexed, so both forward PERMANENTLY, straight to it in one hop.
      // (Until today /resonance forwarded to /tuning; a browser that cached that old permanent
      // redirect may need its cache cleared to reach the page.)
      {
        source: "/resonance/trilogy/tuning",
        destination: "/resonance/trilogy/resonance",
        permanent: true,
      },
      {
        source: "/resonance/trilogy/presence",
        destination: "/resonance/trilogy/resonance",
        permanent: true,
      },
      {
        source: "/resonance/trilogy/grammar-of-god",
        destination: "/resonance",
        permanent: false,
      },
      {
        source: "/resonance/book/article-and-noun",
        destination: "/resonance",
        permanent: false,
      },
      {
        source: "/resonance/book/verb-and-adjective",
        destination: "/resonance",
        permanent: false,
      },
      {
        source: "/resonance/book/conjunction-and-punctuation",
        destination: "/resonance",
        permanent: false,
      },
      {
        source: "/compliance",
        destination: "/resonance",
        permanent: false,
      },
      // ONE INSTANCE, ONE URL (2026-09-23). Ask MORIS runs at askmoris.ai. The two static demos
      // that used to be served from public/moris/ are archived under
      // archive/site-2026-09-23-counsel-and-demos/ and their clean URLs forward there, so a link
      // already sent lands on the live thing instead of 404ing or going dark.
      //
      // TEMPORARY, DELIBERATELY. These are 307s, not 308s. A permanent redirect is cached by the
      // browser past any change of mind, and the demos are archived rather than destroyed.
      {
        source: "/moris/chat",
        destination: "https://askmoris.ai",
        permanent: false,
      },
      {
        source: "/moris/pair",
        destination: "https://askmoris.ai",
        permanent: false,
      },
      // /moris/pair/:id IS NOT REDIRECTED, and the wildcard above still spares it. Those are shared
      // exchanges: a visitor consented to a public link to their own exchange and that link went
      // out. Forwarding it to a marketing page would break a promise made to a person, which is a
      // different act from retiring a demo. The route keeps serving the exchange it names.
      //
      // The companion that was going to live at /resonance/counsel was evaluated on 2026-09-23 and
      // not built; the page came down with it. Forward to the series rather than 404, because the
      // URL was in the nav and the sitemap for four days.
      {
        source: "/resonance/counsel",
        destination: "/resonance",
        permanent: false,
      },
      {
        source: "/moris",
        destination: "/resonance",
        permanent: false,
      },
      {
        source: "/moris/:path((?!pair/).*)",
        destination: "/resonance",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
