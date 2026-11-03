import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollLinkButton } from "@/components/motion/ScrollLinkButton";
import { InstagramIcon, LinkedinIcon, FacebookIcon } from "@/components/icons/SocialIcons";
import { SOCIAL_LINKS } from "@/lib/constants";
import { CLIENT_PROJECTS, CONCEPT_PROJECTS, DOMAINS, thumb } from "@/lib/data/projects";

const WALL = [
  ["adithya", "aframe-retreat", "pattath", "kids-store"].map(thumb),
  ["backwater-homestay", "vr-homestay", "gym-one", "msp", "interior-studio"].map(thumb),
  ["msp", "salon", "adithya", "family-fitness"].map(thumb),
];

const SOCIALS = [
  { href: SOCIAL_LINKS.instagram.href, label: "Instagram", Icon: InstagramIcon },
  { href: SOCIAL_LINKS.linkedin.href, label: "LinkedIn", Icon: LinkedinIcon },
  { href: SOCIAL_LINKS.facebook.href, label: "Facebook", Icon: FacebookIcon },
];

export function Hero() {
  const stats = [
    { value: String(CLIENT_PROJECTS.length), label: "Client websites live" },
    { value: String(CLIENT_PROJECTS.length + CONCEPT_PROJECTS.length), label: "Websites designed and built" },
    { value: String(DOMAINS.length), label: "Industries designed for" },
    { value: "1 week", label: "VR Home Stay, start to finish" },
  ];

  return (
    <section id="home" className="relative isolate overflow-hidden bg-navy-deep">
      <div aria-hidden="true" className="hero-wall">
        {WALL.map((column, c) => (
          <div key={c} className={`hero-wall-col hero-wall-col-${c}`}>
            {[...column, ...column].map((src, i) => (
              <Image key={i} src={src} alt="" width={640} height={400} unoptimized className="hero-wall-shot" />
            ))}
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="hero-wall-fade" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1500px] flex-col justify-end px-5 pb-8 pt-28 sm:px-8 lg:px-10 lg:pb-12">
        <Reveal>
          <p className="eyebrow mb-5 flex items-center gap-3 text-[11px] sm:text-xs font-semibold uppercase text-white/75">
            <span className="live-dot shrink-0" /> <span className="whitespace-nowrap">Web studio for growing brands</span>
          </p>
        </Reveal>
        <h1 className="display-xl text-white">
          <span className="hero-line"><span>We build</span></span>
          <span className="hero-line"><span>websites that</span></span>
          <span className="hero-line"><span className="accent">grow brands.</span></span>
        </h1>

        <div className="mt-7 flex flex-col gap-8 lg:mt-9 lg:flex-row lg:items-end lg:justify-between">
          <Reveal delay={0.18} className="max-w-xl">
            <p className="text-[1.0625rem] leading-relaxed text-white/80 sm:text-xl">
              Webora turns local businesses into brands people can find, trust and buy from online.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:gap-3">
              <Button href="/contact" showArrow={false} className="!px-4 sm:!px-7">Start a project</Button>
              <ScrollLinkButton target="#work" variant="secondary" className="!px-4 sm:!px-7">
                See the work
              </ScrollLinkButton>
            </div>
          </Reveal>
          <Reveal delay={0.28} className="hidden lg:block">
            <div className="flex items-center gap-2.5">
              {SOCIALS.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WEBORA on ${label}`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-navy-deep"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.34}>
          <dl className="mt-7 grid grid-cols-2 gap-x-5 gap-y-5 border-t border-white/15 pt-5 lg:mt-10 lg:grid-cols-4 lg:pt-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-[1.75rem] font-bold leading-none tracking-tight text-white sm:text-4xl">{s.value}</dd>
                <dd className="mt-1.5 text-[13px] leading-snug text-white/60 sm:text-sm">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
