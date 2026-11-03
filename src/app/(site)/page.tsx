import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { ClientMarquee } from "@/components/sections/ClientMarquee";
import { ClientWork } from "@/components/sections/ClientWork";
import { Testimonials } from "@/components/sections/Testimonials";
import { DomainRail } from "@/components/sections/DomainRail";
import { WhyWebora } from "@/components/sections/WhyWebora";
import { SignatureNetwork } from "@/components/sections/SignatureNetwork";
import { About } from "@/components/sections/About";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: { absolute: "WEBORA — We Build Websites That Grow Brands" },
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <ClientMarquee />
      <ClientWork />
      <Testimonials />
      <DomainRail />
      <WhyWebora />
      <SignatureNetwork />
      <About />
      <CtaBand
        heading={
          <>
            Most websites don&rsquo;t fail on design.
            <br />
            <span className="accent">They fail to sell.</span>
          </>
        }
        subtext="See the real reason traffic isn't turning into customers, and where it's costing you."
        primary={{ label: "See the problem", href: "/problem" }}
        secondary={{ label: "Talk to us", href: "/contact" }}
      />
    </>
  );
}
