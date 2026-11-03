import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Team } from "@/components/sections/Team";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "Meet the Builders",
  description:
    "The people behind WEBORA — meet the co-founders building and growing the websites that grow your business.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <>
      <PageHeader
        eyebrow="Meet the Builders"
        title={
          <>
            Two founders.
            <br />
            <span className="accent">No middle layer.</span>
          </>
        }
        description="The person you talk to and the person who builds your website are the people who own the company."
      />

      <Team />

      <CtaBand
        heading="Simple plans. No surprises."
        subtext="Real pricing, real inclusions, no guesswork — see what it takes to get online."
        primary={{ label: "See pricing", href: "/pricing" }}
        secondary={{ label: "Talk to us", href: "/contact" }}
      />
    </>
  );
}
