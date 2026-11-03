import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SitePreview } from "@/components/ui/SitePreview";
import { CLIENT_PROJECTS } from "@/lib/data/projects";

/** Client websites as full-colour panels, each stacking over the one before. */
export function ClientWork() {
  return (
    <section id="work" className="relative scroll-mt-20 bg-navy-deep pb-12 pt-20 sm:pt-32 lg:pb-24">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10">
        <Reveal className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow mb-5 text-xs font-semibold uppercase text-blue-soft">Delivered and live</p>
            <h2 className="display-lg text-white">
              Real clients.
              <br />
              <span className="accent">Real websites.</span>
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-white/70">
            Four businesses that now run on a Webora website. Preview each page here, or open the real thing.
          </p>
        </Reveal>

        <div className="flex flex-col gap-6 lg:gap-0">
          {CLIENT_PROJECTS.map((p, i) => {
            const light = p.slug === "pattath";
            return (
              <article
                key={p.slug}
                className="group client-panel"
                style={
                  {
                    "--panel-top": `${88 + i * 22}px`,
                    background: p.theme.bg,
                    color: p.theme.fg,
                  } as React.CSSProperties
                }
              >
                <div className="order-2 flex flex-col justify-between gap-7 p-6 pt-5 sm:p-10 lg:order-none lg:p-14">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium" style={{ color: p.theme.muted }}>
                      <span className="font-display font-bold" style={{ color: p.theme.fg }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{p.sector}</span>
                      <span aria-hidden="true">/</span>
                      <span>{p.location}</span>
                    </div>
                    <h3 className="font-display mt-6 text-[clamp(2.6rem,5.2vw,5.4rem)] font-bold leading-[0.98] tracking-[-0.03em]">
                      {p.name}
                    </h3>
                    <p className="mt-6 max-w-xl text-base leading-relaxed sm:text-lg" style={{ color: p.theme.muted }}>
                      {p.summary}
                    </p>
                    <ul className="rail -mx-6 mt-6 flex gap-2 px-6 sm:mx-0 sm:flex-wrap sm:px-0">
                      {p.scope.map((s) => (
                        <li
                          key={s}
                          className="shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium"
                          style={{ borderColor: `color-mix(in srgb, ${p.theme.fg} 25%, transparent)` }}
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    {p.quote && (
                      <p className="mb-7 max-w-xl font-serif-accent text-2xl leading-snug sm:text-[1.7rem]">
                        &ldquo;{p.quote}&rdquo;
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-transform hover:-translate-y-0.5 active:scale-[0.98] sm:flex-none"
                        style={{ background: p.theme.accent, color: p.theme.accentFg }}
                      >
                        Visit the website <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                      {p.videoReview && (
                        <Link
                          href="#reviews"
                          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border px-6 text-sm font-semibold active:scale-[0.98] sm:flex-none"
                          style={{ borderColor: `color-mix(in srgb, ${p.theme.fg} 30%, transparent)` }}
                        >
                          <Play className="h-4 w-4" aria-hidden="true" /> Watch their review
                        </Link>
                      )}
                    </div>
                  </div>
                </div>

                <div className="relative order-1 overflow-hidden p-3 pb-0 sm:px-10 sm:pb-0 sm:pt-10 lg:order-none lg:py-14 lg:pl-0 lg:pr-14">
                  <SitePreview
                    full={p.full}
                    alt={`The ${p.name} website`}
                    label={p.host}
                    dark={!light}
                    className="h-[58vw] max-h-[520px] min-h-[230px] sm:h-[480px] lg:h-full lg:max-h-none"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
