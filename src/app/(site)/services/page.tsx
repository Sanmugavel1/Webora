import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "What We Do",
  description:
    "Website development, e-commerce, landing pages, UI/UX, redesigns and ongoing support — built around your business, not the other way around.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="What We Do"
        title={
          <>
            We turn visibility
            <br />
            into <span className="accent">a system.</span>
          </>
        }
        description="Not just a website — a digital presence built to be found, trusted and chosen. Here's exactly what that looks like."
      />
      <Services />
      <Process />
      <CtaBand
        heading="Meet the people building it."
        subtext="No account managers, no middle layer — meet the co-founders who build and grow every WEBORA site."
        primary={{ label: "Meet the team", href: "/team" }}
        secondary={{ label: "Talk to us", href: "/contact" }}
      />
    </>
  );
}
