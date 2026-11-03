import { CLIENT_PROJECTS } from "@/lib/data/projects";

/** A huge band of the names that trust Webora with their website. */
export function ClientMarquee() {
  const names = [...CLIENT_PROJECTS, ...CLIENT_PROJECTS];
  return (
    <section aria-label="Webora clients" className="overflow-hidden bg-blue py-6 text-white sm:py-8">
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {names.map((p, i) => (
              <span key={`${p.slug}-${i}`} className="flex items-center">
                <span className="font-display whitespace-nowrap px-6 text-4xl font-bold tracking-tight sm:px-9 sm:text-6xl">
                  {p.name}
                </span>
                <span aria-hidden="true" className="h-3 w-3 rounded-full bg-white/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
