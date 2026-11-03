"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import { CLIENT_PROJECTS, CONCEPT_PROJECTS, DOMAINS, type ConceptProject, type DomainKey } from "@/lib/data/projects";
import { scrollToSelector } from "@/lib/smooth-scroll";
import { cn } from "@/lib/utils";

const subscribe = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};

const keyFromHash = (hash: string): DomainKey | "all" => {
  const key = hash.slice(1);
  return DOMAINS.some((d) => d.key === key) ? (key as DomainKey) : "all";
};

const CHOICES: { key: DomainKey | "all"; label: string }[] = [
  { key: "all", label: "All work" },
  ...DOMAINS.map((d) => ({ key: d.key, label: d.label })),
];

const countFor = (key: DomainKey | "all") =>
  key === "all"
    ? CLIENT_PROJECTS.length + CONCEPT_PROJECTS.length
    : CLIENT_PROJECTS.filter((p) => p.domain === key).length + CONCEPT_PROJECTS.filter((p) => p.domain === key).length;

/** Every website we've made, browsable one industry at a time. Shareable via /work#fitness. */
export function DomainExplorer() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => "");
  const active = keyFromHash(hash);
  const [open, setOpen] = useState<ConceptProject | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const chipRefs = useRef<Partial<Record<string, HTMLButtonElement | null>>>({});

  useEffect(() => {
    if (window.location.hash) scrollToSelector("#browse", -70);
  }, []);

  useEffect(() => {
    chipRefs.current[active]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [active]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const choose = (key: DomainKey | "all") => {
    window.history.replaceState(null, "", key === "all" ? window.location.pathname : `#${key}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    if (document.querySelector("#browse")!.getBoundingClientRect().top < 70) scrollToSelector("#browse", -70);
  };

  const clients = CLIENT_PROJECTS.filter((p) => active === "all" || p.domain === active);
  const concepts = CONCEPT_PROJECTS.filter((p) => active === "all" || p.domain === active);
  const current = DOMAINS.find((d) => d.key === active);

  return (
    <section id="browse" className="relative scroll-mt-16 bg-navy-deep pb-20 sm:pb-32">
      <div className="mx-auto max-w-[1500px] lg:grid lg:grid-cols-[minmax(320px,0.8fr)_2fr] lg:gap-12 lg:px-10">
        {/* Chooser: a big list on desktop, a sticky swipe rail on phones */}
        <nav aria-label="Browse by domain" className="domain-nav lg:sticky lg:top-24 lg:self-start">
          <p className="eyebrow mb-4 hidden text-xs font-semibold uppercase text-blue-soft lg:block">Browse by domain</p>
          <ul className="rail flex gap-2 px-5 py-3 sm:px-8 lg:block lg:p-0">
            {CHOICES.map((c) => {
              const selected = active === c.key;
              return (
                <li key={c.key} className="shrink-0">
                  <button
                    ref={(el) => {
                      chipRefs.current[c.key] = el;
                    }}
                    type="button"
                    onClick={() => choose(c.key)}
                    aria-pressed={selected}
                    className={cn(
                      "flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-sm font-semibold transition-colors active:scale-[0.97]",
                      "lg:min-h-0 lg:w-full lg:justify-between lg:rounded-none lg:border-0 lg:border-b lg:border-white/10 lg:px-0 lg:py-3.5 lg:text-left lg:active:scale-100",
                      selected
                        ? "border-white bg-white text-navy-deep lg:bg-transparent lg:text-white"
                        : "border-white/20 text-white/75 hover:text-white lg:text-white/45",
                    )}
                  >
                    <span className="lg:font-display lg:text-[1.65rem] lg:font-bold lg:tracking-tight xl:text-[2rem]">{c.label}</span>
                    <span className={cn("text-xs tabular-nums", selected ? "opacity-70" : "opacity-60")}>{countFor(c.key)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="min-w-0 px-5 pt-5 sm:px-8 lg:px-0 lg:pt-0" aria-live="polite">
          <div key={active} className="domain-fade">
            <h2 className="font-display text-[2rem] font-bold leading-none tracking-tight text-white sm:text-5xl">
              {current?.label ?? "Everything we've made"}
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-white/65">
              {current?.blurb ?? "Live client websites first, followed by design concepts across every industry."}
            </p>

            <div className="mt-7 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:mt-9">
              {clients.map((p) => (
                <a key={p.slug} href={p.url} target="_blank" rel="noopener noreferrer" className="group block active:opacity-80">
                  <Card src={p.top} alt={`The ${p.name} website`}>
                    <span className="status-pill">
                      <span className="live-dot !h-1.5 !w-1.5" /> Live client site
                    </span>
                    <span className="card-action">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Card>
                  <span className="font-display mt-3.5 block text-xl font-bold text-white sm:text-2xl">{p.name}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-white/60">{p.location}</span>
                </a>
              ))}
              {concepts.map((p) => (
                <button key={p.slug} type="button" onClick={() => setOpen(p)} className="group block text-left active:opacity-80">
                  <Card src={p.top} alt={`${p.title} concept website`}>
                    <span className="status-pill">Concept</span>
                    <span className="card-action">
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Card>
                  <span className="font-display mt-3.5 block text-xl font-bold text-white sm:text-2xl">{p.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-white/60">{p.note}</span>
                </button>
              ))}
            </div>

            {concepts.length > 0 && (
              <p className="mt-9 max-w-xl border-t border-white/10 pt-4 text-[13px] leading-relaxed text-white/50">
                Concepts are design builds that show what is possible. Brand names and contact details have been removed.
              </p>
            )}
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setOpen(null);
        }}
        aria-label={open ? `${open.title} preview` : undefined}
        className="concept-dialog"
      >
        {open && (
          <div className="flex h-full flex-col overflow-hidden bg-[#10131B] sm:rounded-2xl">
            <div className="flex shrink-0 items-center justify-between gap-4 px-4 py-2.5 text-white sm:px-5">
              <div className="min-w-0">
                <p className="font-display truncate text-lg font-bold">{open.title}</p>
                <p className="truncate text-xs text-white/60">Concept. Brand and contact details removed.</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(null)}
                aria-label="Close preview"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-navy-deep"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <Image src={open.full} alt={`Full page of the ${open.title} concept`} width={1000} height={4000} unoptimized className="h-auto w-full" />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

function Card({ src, alt, children }: { src: string; alt: string; children: React.ReactNode }) {
  return (
    <span className="relative block aspect-[16/10] overflow-hidden rounded-2xl bg-navy-soft ring-1 ring-white/10">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover object-top transition-transform duration-700 ease-out hover-fine:group-hover:scale-[1.04]"
      />
      {children}
    </span>
  );
}
