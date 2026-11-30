import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { share } from "@/lib/share";
import { notFound } from "next/navigation";
import { books, getBook, trilogyOfBook } from "@/lib/canon";
import { leadershipBookForTrilogy } from "@/lib/leadership";
import { listeningFor } from "@/lib/listen";

export function generateStaticParams() {
  return books.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) return { title: "Not found" };
  const desc = book.description[0] ?? book.pullQuote;
  return share(`/resonance/book/${slug}`, {
    title: `${book.title} · Book ${book.n}`,
    description: desc,
  });
}

export default async function BookPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) notFound();

  const trilogy = trilogyOfBook(book);
  const bareTrilogy = trilogy ? trilogy.name.replace(/^The /, "") : "";
  // PREVIOUS AND NEXT RUN ACROSS ALL TWELVE, 2026-11-04 (the approved build map). They used to stop
  // at the edges of the trilogy, so Book III and Book VI were dead ends. Now each volume leads to the
  // one before and the one after it in the series, whichever trilogy that is in.
  const prev = books.find((b) => b.n === book.n - 1);
  const next = books.find((b) => b.n === book.n + 1);
  // THE LEADERSHIP BOOK DRAWN FROM THIS VOLUME'S TRILOGY, the other way onward.
  const leader = trilogy ? leadershipBookForTrilogy(trilogy.slug) : undefined;
  const listen = listeningFor(book.n);

  return (
    <div className="mx-auto max-w-3xl px-6">
      <section className="pt-16 pb-10 sm:pt-20">
        <Link
          href="/resonance"
          className="text-sm text-muted transition-colors hover:text-accent"
        >
          <span aria-hidden>&larr;</span> The Philosophy
        </Link>

        <div className="mt-6 grid gap-8 sm:grid-cols-[200px_1fr] sm:gap-10">
          {/* Artwork first */}
          <div className="mx-auto w-44 sm:mx-0 sm:w-[200px]">
            <div className="relative aspect-[2/3] overflow-hidden rounded-xl border border-line shadow-md">
              <Image
                src={book.cover}
                alt={`Cover of ${book.title}`}
                fill
                sizes="(max-width: 640px) 176px, 200px"
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Then the descriptions */}
          <div className="flex flex-col justify-center">
            {trilogy && (
              <Link
                href={`/resonance/trilogy/${trilogy.slug}`}
                className="text-xs font-medium uppercase tracking-[0.18em] text-accent transition-colors hover:text-ink"
              >
                Trilogy {trilogy.numeral} · {trilogy.name}
              </Link>
            )}
            <h1 className="mt-3 font-serif text-4xl leading-tight text-ink sm:text-5xl">
              {book.title}
            </h1>
            <p className="mt-3 text-sm uppercase tracking-[0.12em] text-muted">
              Book {book.n}
              {book.subtitle ? ` · ${book.subtitle}` : ""}
            </p>
            {book.pullQuote && (
              <p className="mt-6 font-serif text-xl font-light italic leading-relaxed text-ink">
                {book.pullQuote}
              </p>
            )}
            {/* LISTEN, 2026-11-20: only for a volume with a playlist in lib/listen.ts. */}
            {/* ASK MORIS ON EVERY VOLUME, 2026-11-30, on the operator's word ("add the links", "fairly
                prominent"), beside the reading. Overrides the 2026-11-04 /research-only rule; see
                app/resonance/page.tsx. Shown on every volume, with or without a playlist. */}
            <div className="mt-6">
              <div className="flex flex-wrap gap-3">
                {listen && (
                  <a
                    href={listen.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-ink"
                  >
                    Listen on YouTube <span aria-hidden>&rarr;</span>
                  </a>
                )}
                <a
                  href="https://askmoris.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-accent px-5 py-2.5 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-white"
                >
                  Ask the philosophy <span aria-hidden>&#8599;</span>
                </a>
              </div>
              {listen && (
                <p className="mt-2 text-sm text-muted">
                  Read aloud in full: {listen.episodes} episodes, {listen.runtime}.
                </p>
              )}
              <p className="mt-2 text-sm text-muted">
                Bring it something you are weighing: Ask MORIS answers from this
                philosophy and quotes the chapter that speaks to it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* THE SERIES LINE CAME OFF THIS PAGE, 2026-11-04 (the approved build map): the paragraph
          "Four trilogies, twelve volumes, approximately one million words" appears once, on
          /resonance, rather than on every trilogy and volume page. */}

      {/* Book description (editorial) */}
      <section className="border-t border-line pt-10">
        <div className="space-y-4 leading-relaxed text-muted">
          {book.description.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      {/* Central idea (editorial) */}
      {book.centralIdea.length > 0 && (
        <section className="mt-12 rounded-2xl border border-line bg-accent-soft p-8 sm:p-10">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
            The central idea
          </p>
          <div className="mt-3 space-y-4 leading-relaxed text-ink">
            {book.centralIdea.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>
      )}

      {/* Representative passage (verbatim) */}
      {book.passage.quotes.length > 0 && (
        <section className="mt-12 border-t border-line pt-10">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-serif text-2xl text-ink">From the book</h2>
            <span className="shrink-0 text-[0.6rem] uppercase tracking-[0.18em] text-muted">
              Verbatim
            </span>
          </div>
          <div className="mt-6 space-y-5 border-l-2 border-line pl-6">
            {book.passage.quotes.map((q, i) => (
              <p
                key={i}
                className="font-serif text-lg font-light leading-relaxed text-ink"
              >
                {q}
              </p>
            ))}
          </div>
          {book.passage.source && (
            <p className="mt-4 pl-6 text-sm text-muted">{book.passage.source}</p>
          )}
        </section>
      )}

      {/* Relationship to the trilogy (editorial) */}
      {book.relationship.length > 0 && (
        <section className="mt-12 border-t border-line pt-10">
          <h2 className="font-serif text-2xl text-ink">
            {trilogy ? `Place in the ${bareTrilogy} trilogy` : "Place in the trilogy"}
          </h2>
          <div className="mt-3 space-y-4 leading-relaxed text-muted">
            {book.relationship.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>
      )}

      {/* Prev / next across the series */}
      <nav className="mt-14 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
        {prev ? (
          <Link
            href={`/resonance/book/${prev.slug}`}
            className="group rounded-2xl border border-line bg-white p-5 transition-colors hover:border-accent"
          >
            <span className="text-xs uppercase tracking-wide text-muted">
              <span aria-hidden>&larr;</span> Book {prev.n}
            </span>
            <p className="mt-1 font-serif text-lg text-ink transition-colors group-hover:text-accent">
              {prev.title}
            </p>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/resonance/book/${next.slug}`}
            className="group rounded-2xl border border-line bg-white p-5 text-right transition-colors hover:border-accent"
          >
            <span className="text-xs uppercase tracking-wide text-muted">
              Book {next.n} <span aria-hidden>&rarr;</span>
            </span>
            <p className="mt-1 font-serif text-lg text-ink transition-colors group-hover:text-accent">
              {next.title}
            </p>
          </Link>
        ) : (
          <span />
        )}
      </nav>

      {leader && (
        <Link
          href={leader.href}
          className="group mt-4 flex items-center gap-5 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-accent"
        >
          <div className="relative aspect-[2/3] w-14 shrink-0 overflow-hidden rounded-md border border-line">
            <Image src={leader.cover} alt={`Cover of ${leader.title}`} fill sizes="56px" className="object-cover" />
          </div>
          <div>
            <span className="text-xs uppercase tracking-wide text-muted">
              For working leaders, drawn from this trilogy
            </span>
            <p className="mt-1 font-serif text-lg text-ink transition-colors group-hover:text-accent">
              {leader.title}
            </p>
            <p className="text-sm italic text-muted">{leader.tagline}</p>
          </div>
        </Link>
      )}

      <section className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/resonance"
          className="inline-flex items-center gap-1.5 rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
        >
          All twelve volumes <span aria-hidden>&rarr;</span>
        </Link>
        {trilogy && (
          <Link
            href={`/resonance/trilogy/${trilogy.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            The {bareTrilogy} trilogy <span aria-hidden>&rarr;</span>
          </Link>
        )}
      </section>
    </div>
  );
}
