import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { share } from "@/lib/share";
import { amazon, unresolved, type Novel, type NovelSeries } from "@/lib/novels";

const SHOW_SCREEN = false;

// NOVELS. The Unresolved trilogy, by C. T. Herndon, and nothing else. On 2026-12-18, on the operator's
// word, the author's other fiction was taken off this site entirely: no other shelves, no pen-name
// line, and no link to any other site. Do not add them back; see lib/novels.ts.
//
// "COMING SOON" IS ALLOWED HERE AND ONLY HERE (exempted by name in tests/test_books_first.py): a book
// not yet live shows its cover marked as coming, with no buy link until it is live.

export const metadata: Metadata = share("/novels", {
  title: "Novels",
  description:
    "The Unresolved trilogy by C. T. Herndon: literary science fiction. Every published book is on Amazon.",
});

const buy =
  "inline-flex items-center gap-1.5 py-1 text-sm font-medium text-accent transition-colors hover:text-ink";

function Cover({ book, series, size }: { book: Novel; series: NovelSeries; size: string }) {
  return (
    <div className="relative aspect-[2/3] overflow-hidden rounded-lg border border-line shadow-md">
      <Image
        src={book.cover}
        alt={`Cover of ${book.title}, book ${book.n} of ${series.name}`}
        fill
        sizes={size}
        className="object-cover"
      />
    </div>
  );
}

function SeriesHeader({ series }: { series: NovelSeries }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">{series.kicker}</p>
      <h3 className="mt-2 font-serif text-2xl text-ink">{series.name}</h3>
      <p className="mt-2 font-serif text-lg font-light italic text-ink">{series.tagline}</p>
      <p className="mt-3 leading-relaxed text-muted">{series.summary}</p>
      {/* HIDDEN, 2026-11-28, on the operator's word ("i think we need to hide the film and tv stuff for now on the website", "including pivot labs"): the On screen links are off. */}
      {SHOW_SCREEN && series.screen && (
        <Link href={series.screen.href} className={`${buy} mt-2`}>
          On screen: {series.screen.label} <span aria-hidden>&rarr;</span>
        </Link>
      )}
    </div>
  );
}

export default function Novels() {
  return (
    <div className="mx-auto max-w-5xl px-6">
      <section className="pt-14 pb-10 sm:pt-16">
        <h1 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">Novels</h1>
        <p className="mt-5 max-w-2xl font-serif text-xl font-light leading-relaxed text-ink">
          Literary science fiction by C. T. Herndon. Every published book is on
          Amazon.
        </p>
      </section>

      {/* C. T. HERNDON: the Unresolved trilogy, in the books' own pattern: the cover, the line, what
          the book tells, and where to buy it. */}
      <section className="border-t border-line pt-10">
        <h2 className="font-serif text-3xl text-ink">C. T. Herndon</h2>
        <section id={unresolved.slug} className="mt-6 scroll-mt-8">
          <SeriesHeader series={unresolved} />
          <ol className="mt-8 grid gap-10 sm:grid-cols-3 sm:gap-6">
            {unresolved.books.map((b) => (
              <li key={b.n} className="flex flex-col">
                <div className="mx-auto w-48 sm:mx-0 sm:w-full">
                  <Cover book={b} series={unresolved} size="(max-width: 640px) 192px, 300px" />
                </div>
                <p className="mt-4 text-xs uppercase tracking-wide text-muted">Book {b.n}</p>
                <h4 className="mt-0.5 font-serif text-xl text-ink">{b.title}</h4>
                <p className="mt-2 font-serif text-lg font-light italic leading-snug text-ink">
                  {b.tagline}
                </p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{b.hook}</p>
                {b.asin && (
                  <a href={amazon(b.asin)} target="_blank" rel="noopener noreferrer" className={`${buy} mt-3`}>
                    Buy on Amazon <span aria-hidden>&rarr;</span>
                  </a>
                )}
              </li>
            ))}
          </ol>
        </section>
      </section>
    </div>
  );
}
