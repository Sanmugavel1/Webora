import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Testimonials } from "@/components/sections/Testimonials";
import { DomainExplorer } from "@/components/sections/DomainExplorer";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Client websites built by Webora, what those clients say about us, and concept builds across hospitality, fitness, interiors, retail and more.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our work"
        title={
          <>
            Proof,
            <br />
            <span className="accent">not promises.</span>
          </>
        }
        description="Pick your industry and see what we have built for it: live client websites and design concepts, domain by domain."
      />
      <DomainExplorer />
      <Testimonials />
      <CtaBand
        heading={<>Your business could be <span className="accent">next.</span></>}
        subtext="Tell us what you do and who you want to reach. We'll show you what your website could become."
        primary={{ label: "Start your project", href: "/contact" }}
        secondary={{ label: "How we price", href: "/pricing" }}
      />
    </>
  );
}
