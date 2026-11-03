import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ReviewStrip } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { FAQ } from "@/components/sections/FAQ";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with WEBORA — send a project request, call, WhatsApp us, or find us on Instagram, LinkedIn and Facebook.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Let&rsquo;s talk about
            <br />
            <span className="accent">your business.</span>
          </>
        }
        description="Call, WhatsApp, email, or send a project request below — whichever's easiest for you."
      />
      <ReviewStrip />
      <Contact />
      <FAQ />
    </>
  );
}
