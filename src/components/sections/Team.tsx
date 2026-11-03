import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { TEAM_MEMBERS } from "@/lib/data/team";
import { ADITHYA_REVIEW, VR_REVIEW } from "@/lib/data/testimonials";
import { CLIENT_PROJECTS, CONCEPT_PROJECTS } from "@/lib/data/projects";
import { cn } from "@/lib/utils";

const JOURNEY = [
  { who: "Naveen", title: "We listen", text: "The first conversation is with a founder, so what we build fits how your business actually works." },
  { who: "Sanmugavel", title: "We build", text: "The architecture is handled end to end by the person accountable for it, with no hand-offs." },
  { who: "Both of us", title: "We stay", text: "After launch you still talk to the same two people who made your website." },
];

const SPREADS = [
  { bg: "bg-blue", fg: "text-white", muted: "text-white/80", line: "border-white/25", ghost: "text-white/15", position: "object-[50%_12%]" },
  { bg: "bg-[#F2F4F9]", fg: "text-navy-deep", muted: "text-navy-deep/70", line: "border-navy-deep/15", ghost: "text-navy-deep/[0.07]", position: "object-[50%_20%]" },
];

/** The team page's founder spreads, with each person's full story on their own colour. */
export function Team() {
  return (
    <>
      {TEAM_MEMBERS.map((m, i) => {
        const s = SPREADS[i % SPREADS.length];
        const flip = i % 2 === 1;
        return (
          <section key={m.name} className={cn("relative overflow-hidden pb-14 lg:py-24", s.bg, s.fg)}>
            <p aria-hidden="true" className={cn("team-ghost hidden lg:block", s.ghost, flip ? "text-right" : "text-left")}>
              {m.display}
            </p>
            <div className="relative mx-auto grid max-w-[1500px] grid-cols-1 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-10">
              <Reveal className={cn("lg:col-span-5", flip && "lg:order-2 lg:col-start-8")}>
                <div className="relative aspect-[4/5] overflow-hidden lg:rounded-[2rem] lg:shadow-[0_50px_90px_-35px_rgba(0,0,0,0.6)]">
                  <Image
                    src={m.photo!}
                    alt={`${m.name}, ${m.role}`}
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className={cn("object-cover", s.position)}
                  />
                  {/* On phones the name sits on the portrait, like a magazine cover. */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-5 pb-5 pt-28 text-white lg:hidden">
                    <p className="text-sm font-medium text-white/85">{m.role}</p>
                    <p className="font-display mt-1 text-[clamp(2.4rem,12.4vw,5rem)] font-bold leading-[0.95] tracking-[-0.035em]">{m.name}</p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1} className={cn("mt-7 px-5 sm:px-8 lg:col-span-6 lg:mt-0 lg:px-0", flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-7")}>
                <div className="hidden lg:block">
                  <p className={cn("text-sm font-semibold", s.muted)}>{m.role}</p>
                  <h2 className="display-lg mt-3">{m.name}</h2>
                </div>
                <blockquote className="font-serif-accent text-[clamp(1.75rem,3.4vw,3.2rem)] leading-[1.12] lg:mt-8">{m.quote}</blockquote>
                <p className={cn("mt-5 max-w-xl text-[1.0625rem] leading-relaxed lg:mt-7 lg:text-lg", s.muted)}>{m.bio}</p>
                <div className={cn("mt-7 max-w-xl border-t pt-5", s.line)}>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em]">What {m.name.split(" ")[0]} owns</p>
                  <ul className="mt-2">
                    {m.owns.map((o) => (
                      <li key={o} className={cn("border-b py-3 text-base font-medium last:border-0", s.line)}>
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
                {m.portfolio && (
                  <a
                    href={m.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-navy-deep transition-transform hover:-translate-y-0.5 active:scale-[0.98] sm:w-auto"
                  >
                    View {m.name.split(" ")[0]}&rsquo;s portfolio <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </Reveal>
            </div>
          </section>
        );
      })}

      <section className="relative bg-navy-deep py-20 sm:py-32">
        <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="eyebrow mb-5 text-xs font-semibold uppercase text-blue-soft">How two people run every project</p>
            <h2 className="display-lg text-white">
              No hand-offs.
              <br />
              <span className="accent">No guessing who to call.</span>
            </h2>
          </Reveal>
          <ol className="mt-10 grid grid-cols-1 gap-3 lg:mt-14 lg:grid-cols-3 lg:gap-5">
            {JOURNEY.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08} className="h-full">
                <li className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
                  <div className="flex items-center justify-between text-sm font-semibold text-white/60">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-white">{step.who}</span>
                  </div>
                  <h3 className="font-display mt-8 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:mt-14">{step.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-white/70">{step.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>

          <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/10 pt-12 lg:mt-24 lg:grid-cols-2 lg:gap-16 lg:pt-16">
            <Reveal>
              <figure>
                <blockquote className="font-display text-[clamp(1.6rem,3vw,2.8rem)] font-bold leading-[1.1] tracking-tight text-white">
                  &ldquo;{ADITHYA_REVIEW.lead}&rdquo;
                </blockquote>
                <figcaption className="mt-5 text-sm text-white/60">
                  {ADITHYA_REVIEW.author}, {ADITHYA_REVIEW.business}
                </figcaption>
              </figure>
            </Reveal>
            <Reveal delay={0.1}>
              <figure>
                <blockquote className="font-display text-[clamp(1.6rem,3vw,2.8rem)] font-bold leading-[1.1] tracking-tight text-white">
                  &ldquo;{VR_REVIEW.letter[4].split(". ")[0]}.&rdquo;
                </blockquote>
                <figcaption className="mt-5 text-sm text-white/60">
                  {VR_REVIEW.business}, {VR_REVIEW.location}
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <Reveal className="mt-14 flex flex-col gap-6 rounded-3xl bg-white p-6 text-navy-deep sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <dl className="flex gap-10">
              <div>
                <dd className="font-display text-5xl font-bold tracking-tight">{CLIENT_PROJECTS.length}</dd>
                <dt className="mt-1 text-sm text-navy-deep/60">Client websites live</dt>
              </div>
              <div>
                <dd className="font-display text-5xl font-bold tracking-tight">{CLIENT_PROJECTS.length + CONCEPT_PROJECTS.length}</dd>
                <dt className="mt-1 text-sm text-navy-deep/60">Websites built</dt>
              </div>
            </dl>
            <Button href="/work" className="!bg-navy-deep !text-white">See what we&rsquo;ve built</Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
