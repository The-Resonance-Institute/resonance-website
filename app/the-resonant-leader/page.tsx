import Link from "next/link";
import type { Metadata } from "next";
import { share } from "@/lib/share";

// THE RESONANT LEADER, 2026-11-28, on the operator's word ("you make the post for the resonance
// institute page and make the update to the website"). The program built on The Return, for the
// organizations the outreach of 2026-11-27 and 2026-11-28 reached: every message promised a program a
// company's own people run, and until this page nothing on the site said so.
//
// THE COPY is the program overview's (presence repo, marketing/outreach/program_overview_v4.md),
// adapted for the page. THE DATE, 2026-11-28: the operator suspended the no-date rule for The Return
// ("the rule of no date on the return publishing is suspended early 2027 is OK"), so the materials
// say early 2027. tests/test_books_first.py still guards The Return's own page and was not changed
// here; widening it is a separate decision. The one action is
// a mailto with a prefilled subject, the pattern of the notify link and the 2026-09-25 no-form ruling.

export const metadata: Metadata = share("/the-resonant-leader", {
  title: "The Resonant Leader",
  description:
    "The Resonant Leader: a leadership program on drift and coming back, built on The Return by C. T. Herndon, for 8 to 24 operating leaders and run by an organization's own people.",
});

const ASK =
  "mailto:contact@resonanceinstitutellc.com" +
  "?subject=" + encodeURIComponent("The Resonant Leader: a pilot, advance copies or pricing");

const DAY_90 = [
  "a number or a date corrected in the open, without being asked;",
  "decisions made while the leader is away;",
  "the people who carry the cost heard first;",
  "the team's own measures posted, with a sentence under each.",
];

export default function TheResonantLeader() {
  return (
    <div className="mx-auto max-w-5xl px-6">
      <section className="pt-16 pb-12 sm:pt-20">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
          For organizations
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-ink sm:text-5xl">
          The Resonant Leader
        </h1>
        <p className="mt-4 max-w-2xl font-serif text-xl font-light leading-relaxed text-ink sm:text-2xl">
          A leadership program on drift and coming back, built on{" "}
          <Link
            href="/the-return"
            className="text-accent underline decoration-line underline-offset-2 hover:decoration-accent"
          >
            The Return
          </Link>
          , and run by your own people.
        </p>
        <a
          href={ASK}
          className="mt-7 inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-ink"
        >
          Ask about a pilot <span aria-hidden>&rarr;</span>
        </a>
      </section>

      <section className="border-t border-line pt-10">
        <p className="max-w-2xl leading-relaxed text-muted">
          Most leadership programs teach a method: five steps, seven habits, a framework for every
          kind of meeting. Anyone can perform one, including a manager who believes none of it, and
          teams see through it.
        </p>
        <p className="mt-5 max-w-2xl font-serif text-xl font-light leading-relaxed text-ink">
          The Return is about drift: the slow way a leader comes apart from what they said they stood
          for, in moves so small and defensible that the team feels the gap before the leader does.
          What a team comes to trust is the return. The leader notices the gap, says so out loud to
          the people it touched, and closes it.
        </p>
        <p className="mt-5 max-w-2xl leading-relaxed text-muted">
          The book follows one company, a manufacturer, through one hard year, with real, sourced
          cases and no checklists.
        </p>
      </section>

      <section className="mt-12 border-t border-line pt-10">
        <h2 className="font-serif text-2xl text-ink">Who it is for</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          8 to 24 operating leaders whose decisions land on other people: plant and operations
          managers, supervisors, service and field leaders, department heads.
        </p>
      </section>

      <section className="mt-12 border-t border-line pt-10">
        <h2 className="font-serif text-2xl text-ink">What happens</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          Four sessions move from the leader, to the team, to what outlasts the leader. No tool asks
          a leader to score themselves; each asks what happened and what others saw. One act is
          required of everyone: before day 30, each leader names a drift of their own to their team
          and asks to be corrected.
        </p>
        <p className="mt-5 max-w-2xl leading-relaxed text-ink">By day 90, teams should see:</p>
        <ul className="mt-3 max-w-2xl list-disc space-y-1.5 pl-5 leading-relaxed text-muted">
          {DAY_90.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <p className="mt-5 max-w-2xl leading-relaxed text-muted">
          Team members answer five short questions at the start and at day 90. The sponsor&rsquo;s
          readout says what moved, what didn&rsquo;t, and what the program can&rsquo;t claim.
        </p>
      </section>

      <section className="mt-12 border-t border-line pt-10">
        <h2 className="font-serif text-2xl text-ink">How it runs</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          Your own people run it from the Facilitator Guide, which sets out every session minute by
          minute. Each leader has a Workbook. There is no slide deck and no outside consultant.
        </p>
        <p className="mt-5 max-w-2xl leading-relaxed text-muted">
          The program runs as four three-hour sessions over about four months, or as a two-day
          intensive followed by four guided weeks. Both formats have check-ins at 30 and 90 days.
          The author is available for a virtual Q&amp;A with a cohort, or a keynote.
        </p>
      </section>

      <section className="mt-12 border-t border-line pt-10">
        <h2 className="font-serif text-2xl text-ink">The materials</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          The Return: Every Leader Drifts. Coming Back Is the Work., with The Return: Workbook and
          The Return: Facilitator Guide, in paperback, early 2027. Advance copies of all three are available.
        </p>
      </section>

      <section className="mt-12 border-t border-line pt-10">
        <h2 className="font-serif text-2xl text-ink">Who wrote it</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          C. T. Herndon spent twenty-five years leading people in industrial manufacturing, up to
          president and COO of a 25-plant building-products business, and served as a U.S. Army
          military intelligence officer, including Desert Storm. The program grew out of{" "}
          <Link
            href="/resonance"
            className="text-accent underline decoration-line underline-offset-2 hover:decoration-accent"
          >
            A Living Philosophy
          </Link>
          , his twelve-volume work.
        </p>
      </section>

      <section className="mt-14 border-t border-line pt-10 pb-6">
        <p className="max-w-2xl leading-relaxed text-muted">
          Ask about a pilot, advance copies or pricing: contact@resonanceinstitutellc.com
        </p>
        <a
          href={ASK}
          className="mt-7 inline-flex items-center gap-1.5 rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
        >
          Ask about a pilot <span aria-hidden>&rarr;</span>
        </a>
      </section>
    </div>
  );
}
