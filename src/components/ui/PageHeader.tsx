import { Reveal } from "@/components/motion/Reveal";

interface PageHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
}

/** Oversized opening statement for every inner page. */
export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-navy-deep pb-12 pt-28 sm:pb-20 sm:pt-44 lg:pt-52">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-mesh" />
      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="eyebrow mb-6 flex items-center gap-3 text-xs font-semibold uppercase text-white/75">
            <span className="live-dot" /> {eyebrow}
          </p>
          <h1 className="display-xl text-white">{title}</h1>
          {description && (
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl">{description}</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
