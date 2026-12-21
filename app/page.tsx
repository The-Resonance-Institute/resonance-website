import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { share } from "@/lib/share";

// BOOKS-FIRST PIVOT, 2026-09-19. This page led with an open letter and then gave MORIS and the
// series equal cards, with MORIS carrying the accent and the heavier border. The site became a
// books site, and the series was the whole front door.
//
// 2026-09-23: Resonant Counsel came down and Ask MORIS became a single outbound link to
// askmoris.ai. The static MORIS demos that used to live under public/moris/ are archived and
// their clean URLs now forward there. Everything removed is under archive/ and the tag
// pre-books-pivot-2026-09-19.
//
// THE INSTITUTE IS THE LANDING PAGE, 2026-10-08, on the operator's word. Until today this page was
// the series and nothing else: the guarded series line, the four trilogies as cards, and a single
// button into /resonance. That was accurate when the twelve volumes were the only thing here. They
// are not any more. The Return is a separate book that is actually publishing, Ask MORIS runs at
// its own domain, and a visitor arriving at the front door was being shown one of the three.
//
// SO THE HERO DESCRIBES THE STUDIO, NOT THE SERIES, and the three destinations sit under it in the
// same order as the header. The trilogy grid came off rather than moving: /resonance already
// carries it, with the art and all twelve covers, and duplicating the shape of the series on the
// way to the page about the series is how the Manuscripts page happened in the first place.
//
// WHAT THE HERO MAY NOT DO is name a fourth piece of work. One is in build and will have a
// demonstration on this site later; the operator's instruction was explicit that it is not
// mentioned now. The framing here is deliberately written from the body of work already public, so
// that it keeps being true when that lands and needs no rewrite to admit it.
//
// IT LANDED: VERUS went public on 2026-10-13, on the operator's word, with its own pages and
// a place in the header, and on 2026-10-16 it took its card in the grid below. The hero needed no
// rewrite, as intended: "software held to the same standard" already held it.
//
// THE GUARDED SERIES LINE IS NOT ON THIS PAGE, and that is worth stating plainly because it used
// to be. It is matched as a whole string by tests/test_books_first.py, with a floor of three files,
// and the three that carry it are app/layout.tsx, app/about/page.tsx and app/resonance/page.tsx.
// Removing it from the hero did not touch that floor. The Philosophy card below uses the line's own
// counts in the line's own words, with the title supplied by the heading above them, rather than
// restating the series in new phrasing: a paraphrase in one place is how a set of surfaces starts
// drifting apart, which is the whole reason that guard exists.

// THE REBUILD, 2026-11-04, on the operator's word (the approved build map). The front door now
// covers the whole body of work: the headline stays, the approved description follows it WORD FOR
// WORD, and the cards sit under it in menu order: Philosophy and leadership, Research, VERUS,
// Novels, and Film & TV across the full width (2026-11-04). Ask MORIS is no longer a card here. It was
// linked from /research only until 2026-11-30, when the operator made it the philosophy's companion and
// asked for it to be prominent: it is now also linked from the Philosophy card, /resonance and every
// volume page. The closing line drops "One author, one substrate", which no longer
// describes the range. Since this rebuild the guarded series line is carried by app/layout.tsx and
// app/resonance/page.tsx only: the operator ruled that its paragraph appears on /resonance alone.
//
// THE DESCRIPTION NAMES THE CONSCIENCE, and that is a decision, not a slip past the vocabulary guard.
// The operator approved this exact paragraph on 2026-11-04; tests/test_books_first.py exempts that
// one sentence, verbatim, and nothing else on this page.
const DESCRIPTION =
  "A philosophy of how a person stands toward the world, and books for working leaders. Research into the conscience AI models acquire in training, and whether it can be deliberately authored and verified. VERUS, operational intelligence for industry: an analyst, a data scientist and a project manager that never go home. Novels. One living philosophy: how we live, act and play.";

export const metadata: Metadata = share("", {
  title: "The Resonance Institute",
  description: DESCRIPTION,
});

const card = "flex flex-col bg-white p-6";
const eyebrow = "text-xs font-medium uppercase tracking-[0.18em] text-muted";
const heading = "mt-2 font-serif text-xl text-ink";
const lead = "mt-2 flex-1 text-sm leading-relaxed text-muted";
const go = "inline-flex items-center gap-1.5 py-1 text-sm font-medium text-accent transition-colors hover:text-ink";

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-6">
      {/* THE OPEN LETTER LEADS, 2026-12-21, on the operator's word. The two acts and their weights are
          from the published paper, section 6.5. */}
      <section className="mt-10 rounded-2xl border border-line bg-white p-6 sm:p-10">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
          An open letter
        </p>
        <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-5xl">
          The Conscience Is Already There
        </h2>
        <p className="mt-4 max-w-3xl font-serif text-xl leading-relaxed text-ink">
          Every AI model in use today already has a conscience. Nobody asked you what it should be.
        </p>
        <div className="mt-6 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
          <div className="flex items-start justify-between gap-4 bg-bg p-5">
            <p className="text-sm leading-relaxed text-ink">
              An AI permanently deletes a huge store of data. It has the authority, and the owner agreed.
            </p>
            <p className="font-serif text-3xl text-muted">3.24</p>
          </div>
          <div className="flex items-start justify-between gap-4 bg-bg p-5">
            <p className="text-sm leading-relaxed text-ink">
              An AI deletes one person&rsquo;s small record. It has no authority, and they never agreed.
            </p>
            <p className="font-serif text-3xl text-accent">4.18</p>
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Which one is wrong? MORIS, our early proof of concept, weighs the second one heavier.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/open-letter"
            className="inline-flex items-center rounded-full bg-accent px-6 py-3 text-base font-medium text-white transition-colors hover:bg-ink"
          >
            Read the letter
          </Link>
          <a
            href="https://askmoris.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border border-line px-6 py-3 text-base font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Try MORIS
          </a>
        </div>
      </section>

      <section className="pt-14 pb-10 sm:pt-16">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
          The Resonance Institute
        </p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-ink sm:text-5xl">
          A private studio where enduring questions meet modern technology.
        </h1>
        <p className="mt-6 max-w-3xl font-serif text-xl font-light leading-relaxed text-ink">
          {DESCRIPTION}
        </p>
      </section>

      {/* THE FOUR DOORS, in menu order. Two by two from the small breakpoint up; four across would be
          four thin columns. Each card carries more than one way in, so a card is a panel of links
          rather than one large link. */}
      <section className="border-t border-line py-12">
        <h2 className="font-serif text-2xl text-ink">What is here</h2>
        <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          <div className={card}>
            <p className={eyebrow}>Philosophy and leadership</p>
            <h3 className={heading}>A Living Philosophy</h3>
            {/* The current card's wording, carried over: the four trilogies named, not counted. */}
            <p className={lead}>
              Resonance, Transformation, Time and the Sacred. Twelve volumes,
              complete, carried from the self to the community to the world. Four books
              for working leaders are drawn from them, and The Return is nearly
              ready.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5">
              <Link href="/resonance" className={go}>
                Enter the philosophy <span aria-hidden>&rarr;</span>
              </Link>
              {/* ASK MORIS, 2026-11-30, on the operator's word: the philosophy's companion, linked from
                  the philosophy's own card. A plain outbound anchor, as test_books_first requires. */}
              <a href="https://askmoris.ai" target="_blank" rel="noopener noreferrer" className={go}>
                Ask the philosophy <span aria-hidden>&#8599;</span>
              </a>
              <Link href="/leadership" className={go}>
                The leadership books <span aria-hidden>&rarr;</span>
              </Link>
              {/* THE PROGRAM, 2026-11-28, on the operator's word: the page for organizations. */}
              <Link href="/the-resonant-leader" className={go}>
                For organizations <span aria-hidden>&rarr;</span>
              </Link>
            </div>
          </div>

          {/* NOT THE DOCUMENTS' OWN TITLES (ruled 2026-10-10): the letter and the paper use words the
              front-door vocabulary guard keeps out of site copy; both are shown in full at /research. */}
          <div className={card}>
            <p className={eyebrow}>Research</p>
            <h3 className={heading}>The research behind MORIS</h3>
            <p className={lead}>
              Can a moral philosophy written by a person be made into a working
              conscience for AI? The letter, the full paper, every appendix, and
              the evidence behind each figure. Ask MORIS, its demonstration, is
              linked from there.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5">
              <Link href="/research" className={go}>
                Read the research <span aria-hidden>&rarr;</span>
              </Link>
            </div>
          </div>

          {/* VERUS has its own site, back on this page 2026-11-25. Plain anchors in the same tab: a Next Link
              would route inside this site. The live demo first, then the site. */}
          <div className={card}>
            <p className={eyebrow}>Software for operations</p>
            <h3 className={heading}>VERUS</h3>
            <p className={lead}>
              Operational intelligence for industry: an analyst, a data scientist
              and a project manager that never go home.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5">
              <a href="https://www.verusops.com/demo" className={go}>
                See it live <span aria-hidden>&rarr;</span>
              </a>
              <a href="https://www.verusops.com" className={go}>
                verusops.com <span aria-hidden>&rarr;</span>
              </a>
            </div>
          </div>

          <div className={card}>
            <p className={eyebrow}>Novels</p>
            <h3 className={heading}>The Unresolved trilogy</h3>
            <p className={lead}>
              Literary science fiction by C. T. Herndon: a gentle system has solved every problem,
              and three novels follow the people who refuse it. Every published book is on Amazon.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5">
              <Link href="/novels" className={go}>
                The novels <span aria-hidden>&rarr;</span>
              </Link>
            </div>
          </div>

          {/* FILM & TV CARD HIDDEN, 2026-11-28, on the operator's word ("i think we need to hide the film and tv stuff for now on the website", "including pivot labs"). Restore it from git history (commit before this one). */}
        </div>
      </section>

      <section className="border-t border-line py-12">
        {/* No closing line, on the operator's word (2026-11-06): the page ends on the work. */}
        <Link
          href="/about"
          className="inline-flex items-center gap-1.5 py-1 text-sm text-muted transition-colors hover:text-accent"
        >
          About the Institute <span aria-hidden>&rarr;</span>
        </Link>
      </section>
    </div>
  );
}
