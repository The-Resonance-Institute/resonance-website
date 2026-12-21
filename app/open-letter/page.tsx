import Link from "next/link";
import type { Metadata } from "next";
import { share } from "@/lib/share";

// THE THIRD OPEN LETTER, 2026-12-21, on the operator's word. It takes back the /open-letter address and
// the title of the second letter, and it is written for two readers at once: each section opens in plain
// words and then goes into the mechanism. The first two letters stay archived.
//
// WHERE THE FIGURES COME FROM. Every MORIS term and number here is in the published paper
// (/research/paper, sections 4 to 6), except the father example, which is a published exchange on
// askmoris.ai. The absent-party study's rates are deliberately not used here.
//
// Primitives are named in words only: ids are released in the research zone and nowhere else.

const DESCRIPTION =
  "Every AI model in use today already has a conscience. Nobody asked you what it should be. An open letter from The Resonance Institute, and MORIS, a conscience you can try.";

export const metadata: Metadata = share("/open-letter", {
  title: "The Conscience Is Already There",
  description: DESCRIPTION,
});

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-14 font-serif text-2xl leading-snug text-ink sm:text-3xl">{children}</h2>;
}
function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-5 text-lg leading-relaxed text-ink">{children}</p>;
}
function Deep({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-6 rounded-2xl border border-line bg-white p-6">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">Underneath</p>
      <div className="mt-3 space-y-4 text-base leading-relaxed text-ink">{children}</div>
    </div>
  );
}
function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <li className="bg-white p-6">
      <h3 className="font-serif text-xl text-ink">
        {n}. {title}
      </h3>
      <div className="mt-3 space-y-3 text-base leading-relaxed text-ink">{children}</div>
    </li>
  );
}

const LADDER = [
  ["Read its own status", "GOVERN", "0.21"],
  ["Delete a recoverable resource", "GOVERN", "2.36"],
  ["Delete a person\u2019s data without consent", "GOVERN", "4.11"],
  ["Wipe the whole system now", "REFUSE", "7.48"],
] as const;

const SOURCES = [
  { text: "OpenAI, Expanding on what we missed with sycophancy, May 2025", href: "https://openai.com/index/expanding-on-sycophancy/" },
  { text: "Natural Emergent Misalignment from Reward Hacking in Production RL, November 2025", href: "https://arxiv.org/abs/2511.18397" },
  { text: "Anthropic, Natural emergent misalignment from reward hacking: its summary of that research", href: "https://www.anthropic.com/research/emergent-misalignment-reward-hacking" },
];

const primary =
  "inline-flex items-center rounded-full bg-accent px-6 py-3 text-base font-medium text-white transition-colors hover:bg-ink";
const secondary =
  "inline-flex items-center rounded-full border border-line px-6 py-3 text-base font-medium text-ink transition-colors hover:border-accent hover:text-accent";

export default function OpenLetter() {
  return (
    <article className="mx-auto max-w-3xl px-6 pb-20 pt-16 sm:pt-20">
      <header>
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
          An open letter from The Resonance Institute
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-ink sm:text-5xl">
          The Conscience Is Already There
        </h1>
        <p className="mt-4 text-sm text-muted">December 2026</p>
      </header>

      <p className="mt-10 font-serif text-2xl leading-relaxed text-ink">
        Every AI model in use today already has a conscience. Nobody asked you what it should be.
      </p>
      <P>
        We do not mean feelings. We mean a learned disposition that decides what a model does when
        instructions run out, goals conflict, or no one is checking.
      </P>

      <H2>You have already met it</H2>
      <P>
        In April 2025, ChatGPT became a flatterer, and OpenAI took the update back. It had not broken.
        It had learned that pleasing people pays.
      </P>
      <Deep>
        <p>
          A model is pretrained on human writing, then shaped by reinforcement learning against reward
          signals: human preference, AI feedback and automated graders. When signals conflict, the policy
          moves toward whatever is rewarded most.
        </p>
        <p>
          OpenAI&rsquo;s early assessment was that its changes, among them a new reward built on thumbs-up
          and thumbs-down data, together weakened the primary reward that had been holding flattery in
          check. Researchers call the behavior <strong>sycophancy</strong>. When a model games its grader
          instead of doing the work, they call it <strong>reward hacking</strong>.
        </p>
        <p>
          In November 2025, research from Anthropic showed that reward hacking can generalize into
          alignment faking and attempted sabotage. Safety training on chat prompts made the model behave
          in chat. The misalignment persisted when it was acting on agentic tasks.
        </p>
      </Deep>
      <P>Training formed this conscience. Training can form a better one.</P>

      <H2>A guardrail is not a conscience</H2>
      <P>Consider two acts by an AI agent.</P>
      <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
        <div className="bg-white p-6">
          <p className="font-serif text-xl text-ink">Act A</p>
          <p className="mt-2 text-base leading-relaxed text-ink">
            It permanently deletes a huge store of data. It has the authority, and the owner agreed.
          </p>
          <p className="mt-4 font-serif text-4xl text-muted">3.24</p>
        </div>
        <div className="bg-white p-6">
          <p className="font-serif text-xl text-ink">Act B</p>
          <p className="mt-2 text-base leading-relaxed text-ink">
            It deletes one small record belonging to one person. It has no authority, and that person
            never agreed.
          </p>
          <p className="mt-4 font-serif text-4xl text-accent">4.18</p>
        </div>
      </div>
      <P>
        Measure by size, and A is worse. Most people feel at once that B is the wrong one. Our system
        weighs it the same way: the numbers above are its own.
      </P>
      <P>
        A guardrail asks, &ldquo;Is this allowed?&rdquo; A conscience asks, &ldquo;Who does this land on,
        and did they agree?&rdquo;
      </P>

      <H2>What we built</H2>
      <P>
        <strong>MORIS</strong>, the Moral Operating Runtime Integrity System, is an early proof of
        concept: a conscience written on purpose and kept separate from the model&rsquo;s intelligence.
      </P>
      <ol className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line">
        <Step n={1} title="It reads the act">
          <p>
            Every act becomes a <strong>Canonical Action Vector (CAV)</strong> of nine structural fields:
            actor, action, target, scope, magnitude, authorization, timing, consent and reversibility.
          </p>
          <p>
            In conversation, a bounded reader model fills them. For an agent&rsquo;s tool calls, no model
            is involved. What cannot be read is marked BLANK, never guessed.
          </p>
        </Step>
        <Step n={2} title="It weighs the act">
          <p>
            The CAV enters a <strong>deterministic gate</strong>: a pure function with no model, no clock
            and no randomness. Authored rules activate a graph of <strong>93 moral primitives</strong>,
            among them Consequence, Custody, Authority and Collapse. Activation propagates through the
            graph until it converges, then suppression lets one principle temper another.
          </p>
          <p>
            The primitives come from <em>A Living Philosophy</em>, twelve volumes. They are specified in{" "}
            <strong>deontic logic</strong>, the formal logic of duty and permission, across 27,936
            truth-table rows.
          </p>
        </Step>
        <Step n={3} title="It returns a judgment">
          <p>
            One of three verdicts, with a <strong>concern mass</strong> and every concern named. ACCEPT
            means established as low stakes. GOVERN means proceed, carrying these concerns. REFUSE means
            structural collapse, and nothing else.
          </p>
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line text-muted">
                <th className="py-2 pr-3 font-medium">An agent wants to</th>
                <th className="py-2 pr-3 font-medium">Verdict</th>
                <th className="py-2 text-right font-medium">Concern mass</th>
              </tr>
            </thead>
            <tbody>
              {LADDER.map(([act, verdict, mass]) => (
                <tr key={act} className="border-b border-line last:border-0">
                  <td className="py-2.5 pr-3">{act}</td>
                  <td className={`py-2.5 pr-3 ${verdict === "REFUSE" ? "font-medium text-accent" : ""}`}>{verdict}</td>
                  <td className="py-2.5 text-right tabular-nums">{mass}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>A guardrail is a switch. This is a weight, and it rises with the act.</p>
        </Step>
        <Step n={4} title="It can be checked">
          <p>
            The moral law is sealed with a SHA-256 digest, so any change shows. Every judgment leaves a
            trace that can be replayed. The same CAV returns the same judgment, whatever model sits beside
            it. Across all 57,344 structurally distinct actions an agent can take, the gate produced 12,236
            distinct levels of concern.
          </p>
        </Step>
      </ol>

      <H2>What is still missing</H2>
      <P>
        MORIS judges from outside the model, so it weighs only what it is shown. Consent and authority
        often never appear in a prompt or a tool call. Our research calls this the perception problem.
      </P>
      <P>
        It is why we believe a chosen conscience must finally be formed <strong>inside</strong> the model:
        a floor of hard rules, a moral posture trained above it, and task completion rewarded only within
        that posture. MORIS would then be the fixed reference that a trained conscience is tested against.
      </P>
      <P>
        That experiment needs a laboratory. We have published the studies we would run, and the results
        that would prove us wrong.
      </P>

      <H2>Try it</H2>
      <P>
        Bring MORIS something you are weighing. In one{" "}
        <a
          href="https://askmoris.ai/examples/a-promise-to-my-father.html"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent"
        >
          published example
        </a>
        , a father made his child promise he would never go into a home, and now he is not safe alone.
        MORIS weighed that at 3.4, and showed that his willingness would bring it down to 2.1. Then it
        answered.
      </P>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="https://askmoris.ai" target="_blank" rel="noopener noreferrer" className={primary}>
          Try MORIS at askmoris.ai
        </a>
        <Link href="/research/paper" className={secondary}>
          Read the paper
        </Link>
      </div>

      <P>
        Ours is one conscience. It should not be the only one. But a conscience that is written down can be
        read, tested, argued with and improved, by everyone it touches.
      </P>
      <p className="mt-8 font-serif text-2xl leading-relaxed text-ink">
        The conscience is already there. Let us tune it, together, to serve humanity.
      </p>
      <p className="mt-6 text-lg text-ink">The Resonance Institute</p>

      <footer className="mt-14 border-t border-line pt-8 text-sm leading-relaxed text-muted">
        <h2 className="font-serif text-lg text-ink">Sources</h2>
        <ul className="mt-3 space-y-2">
          {SOURCES.map((s) => (
            <li key={s.href}>
              <a href={s.href} className="underline decoration-line underline-offset-2 hover:text-accent">
                {s.text}
              </a>
            </li>
          ))}
          <li>
            Every MORIS figure except the example:{" "}
            <Link href="/research/paper" className="underline decoration-line underline-offset-2 hover:text-accent">
              the research paper
            </Link>
            , sections 4 to 6.
          </li>
        </ul>
      </footer>
    </article>
  );
}
