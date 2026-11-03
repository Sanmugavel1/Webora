import type { Metadata } from "next";
import { Blocks, Layers, LifeBuoy, ShieldCheck, MessageCircle, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/sections/CtaBand";
import { ADITHYA_REVIEW, VR_REVIEW } from "@/lib/data/testimonials";
import { PHONE_TEL, WHATSAPP_LINK } from "@/lib/constants";

const FACTORS = [
  { icon: Layers, title: "Size of the website", text: "How many pages you need and how much content they carry." },
  { icon: Blocks, title: "Features you need", text: "Enquiry forms, an owner admin panel, an online store, payments or order tracking." },
  { icon: LifeBuoy, title: "Support after launch", text: "How much help you want with updates and changes once you are live." },
];

const PROMISES = [
  { icon: Sparkles, title: "Cost-effective", text: "We price to suit growing businesses, startups and new ventures." },
  { icon: MessageCircle, title: "Requirements first", text: "You only pay for what your business actually needs." },
  { icon: ShieldCheck, title: "Agreed in writing", text: "Your scope and final price are confirmed before work starts." },
];

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Webora prices every website around your requirements, at a cost-effective rate. Tell us what you need and we'll send you a quote.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title={
          <>
            Your requirements.
            <br />
            <span className="accent">A cost-effective price.</span>
          </>
        }
        description="No fixed packages to squeeze into. Tell us what your business needs, and we'll quote a fair price for exactly that."
      />

      <section className="relative bg-navy-deep pb-20 sm:pb-28">
        <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10">
          <Reveal className="flex flex-col gap-3 sm:flex-row">
            <Button href="/contact">Get your quote</Button>
            <Button href={WHATSAPP_LINK} external variant="secondary" showArrow={false}>
              Chat on WhatsApp
            </Button>
          </Reveal>

          <Reveal className="mt-16 lg:mt-24">
            <p className="eyebrow mb-5 text-xs font-semibold uppercase text-blue-soft">What shapes your quote</p>
          </Reveal>
          <ol className="grid grid-cols-1 border-t border-white/15 lg:grid-cols-3 lg:gap-10">
            {FACTORS.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.08} as="div">
                <li className="flex h-full gap-5 border-b border-white/15 py-7 lg:flex-col lg:border-b-0 lg:py-10">
                  <Icon className="h-7 w-7 shrink-0 text-blue-soft" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">{title}</h2>
                    <p className="mt-2 text-base leading-relaxed text-white/70">{text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-blue py-16 text-white sm:py-24">
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-3 lg:px-10">
          {PROMISES.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <Icon className="h-8 w-8" strokeWidth={1.5} aria-hidden="true" />
              <h2 className="font-display mt-5 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
              <p className="mt-3 text-[1.0625rem] leading-relaxed text-white/85">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[#F2F4F9] py-16 text-navy-deep sm:py-24">
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <Reveal>
            <figure>
              <blockquote className="font-display text-[clamp(1.6rem,3vw,2.8rem)] font-bold leading-[1.1] tracking-tight">
                &ldquo;{ADITHYA_REVIEW.rest[1].split("—")[0].trim()}.&rdquo;
              </blockquote>
              <figcaption className="mt-5 text-sm text-navy-deep/60">
                {ADITHYA_REVIEW.author}, {ADITHYA_REVIEW.business}
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.1}>
            <figure>
              <blockquote className="font-display text-[clamp(1.6rem,3vw,2.8rem)] font-bold leading-[1.1] tracking-tight">
                &ldquo;{VR_REVIEW.letter[2].split(". ")[0]}.&rdquo;
              </blockquote>
              <figcaption className="mt-5 text-sm text-navy-deep/60">
                {VR_REVIEW.business}, {VR_REVIEW.location}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <CtaBand
        heading={<>Tell us what you need. <span className="accent">We&rsquo;ll price it fairly.</span></>}
        subtext="Share your requirements and we'll get back to you with a clear, cost-effective quote."
        primary={{ label: "Get your quote", href: "/contact" }}
        secondary={{ label: "Call now", href: `tel:${PHONE_TEL}`, external: false }}
      />
    </>
  );
}
