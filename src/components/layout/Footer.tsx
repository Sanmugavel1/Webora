import Link from "next/link";
import { Mail } from "lucide-react";
import { InstagramIcon, LinkedinIcon, FacebookIcon, WhatsAppIcon } from "@/components/icons/SocialIcons";
import { Logo } from "@/components/ui/Logo";
import { NAV_LINKS, SOCIAL_LINKS, CONTACT_EMAIL, WHATSAPP_LINK, WHATSAPP_DISPLAY } from "@/lib/constants";
import { SERVICES } from "@/lib/data/services";
import { CLIENT_PROJECTS } from "@/lib/data/projects";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-deep pt-16 sm:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: "var(--gradient-primary)" }}
      />
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pb-10 lg:grid-cols-5 lg:gap-8 lg:pb-12">
          <div className="col-span-2 lg:col-span-1">
            <Logo variant="light" />
            <p className="mt-4 max-w-[220px] text-sm leading-relaxed text-mist">
              We build websites that grow brands.
            </p>
          </div>

          <FooterColumn title="Navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex min-h-11 items-center lg:min-h-9 text-sm text-mist transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </FooterColumn>

          <FooterColumn title="Services">
            {SERVICES.map((service) => (
              <Link
                key={service.title}
                href="/services"
                className="flex min-h-11 items-center lg:min-h-9 text-sm text-mist transition-colors hover:text-white"
              >
                {service.title}
              </Link>
            ))}
          </FooterColumn>

          <FooterColumn title="Client Websites">
            {CLIENT_PROJECTS.map((project) => (
              <a
                key={project.slug}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center lg:min-h-9 text-sm text-mist transition-colors hover:text-white"
              >
                {project.name}
              </a>
            ))}
          </FooterColumn>

          <FooterColumn title="Get In Touch">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex min-h-11 items-center lg:min-h-9 gap-2.5 text-sm text-mist transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4" strokeWidth={1.75} />
              <span className="min-w-0 truncate">{CONTACT_EMAIL}</span>
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center lg:min-h-9 gap-2.5 text-sm text-mist transition-colors hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {WHATSAPP_DISPLAY}
            </a>
            <a
              href={SOCIAL_LINKS.instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center lg:min-h-9 gap-2.5 text-sm text-mist transition-colors hover:text-white"
            >
              <InstagramIcon className="h-4 w-4" />
              Instagram
            </a>
            <a
              href={SOCIAL_LINKS.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center lg:min-h-9 gap-2.5 text-sm text-mist transition-colors hover:text-white"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={SOCIAL_LINKS.facebook.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center lg:min-h-9 gap-2.5 text-sm text-mist transition-colors hover:text-white"
            >
              <FacebookIcon className="h-4 w-4" />
              Facebook
            </a>
          </FooterColumn>
        </div>

        <p aria-hidden="true" className="footer-wordmark">WEBORA</p>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pb-28 pt-8 sm:flex-row lg:pb-8 lg:pr-20">
          <p className="font-display text-sm font-medium text-mist">
            From your business to the world.
          </p>
          <p className="text-xs text-mist/60">
            © 2026 WEBORA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-widest text-mist/70">
        {title}
      </h3>
      <div className="mt-4 flex flex-col gap-1">{children}</div>
    </div>
  );
}
