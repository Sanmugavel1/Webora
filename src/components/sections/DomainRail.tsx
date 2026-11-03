import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { DOMAINS, domainCounts } from "@/lib/data/projects";

export function countLabel(key: Parameters<typeof domainCounts>[0]) {
  const { live, concepts } = domainCounts(key);
  return [live && `${live} live`, concepts && `${concepts} concept${concepts > 1 ? "s" : ""}`].filter(Boolean).join(" / ");
}

/** Home-page doorway: one big tile per industry, swipeable on phones. */
export function DomainRail() {
  return (
    <section id="domains" className="relative scroll-mt-16 overflow-hidden bg-navy py-20 sm:py-32">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow mb-5 text-xs font-semibold uppercase text-blue-soft">Browse by domain</p>
            <h2 className="display-lg text-white">
              Find your
              <br />
              <span className="accent">industry.</span>
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-white/70">
            See what a Webora website looks like for a business like yours.
          </p>
        </Reveal>
      </div>

      <div className="rail mt-9 flex snap-x snap-mandatory gap-3 px-5 sm:px-8 lg:mx-auto lg:mt-14 lg:grid lg:max-w-[1500px] lg:grid-cols-3 lg:gap-5 lg:px-10">
        {DOMAINS.map((d) => (
          <Link
            key={d.key}
            href={`/work#${d.key}`}
            className="group block w-[78vw] max-w-[360px] shrink-0 snap-center overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] active:scale-[0.985] lg:w-auto lg:max-w-none lg:transition-transform"
          >
            <span className="relative block aspect-[16/10] overflow-hidden bg-navy-soft">
              <Image
                src={d.cover}
                alt=""
                fill
                sizes="(min-width: 1024px) 33vw, 78vw"
                className="object-cover object-top transition-transform duration-700 ease-out hover-fine:group-hover:scale-105"
              />
            </span>
            <span className="flex items-center justify-between gap-3 p-5 sm:p-6">
              <span className="min-w-0">
                <span className="font-display block text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
                  {d.label}
                </span>
                <span className="mt-1.5 block text-[13px] font-medium text-white/60">{countLabel(d.key)}</span>
              </span>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-navy-deep transition-transform duration-300 hover-fine:group-hover:rotate-45">
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
