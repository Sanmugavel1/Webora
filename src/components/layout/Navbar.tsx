"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { NAV_LINKS, WHATSAPP_LINK } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/icons/SocialIcons";
import { cn } from "@/lib/utils";
import { scrollToSelector } from "@/lib/smooth-scroll";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile menu on route change — adjusted during render (per
  // React's "you might not need an effect" guidance) rather than in an
  // effect, so it can't cause an extra cascading render.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // In-page section links (currently just "Work") smooth-scroll instead of
  // navigating when already on the page they point into — otherwise the
  // Link falls through to a normal route change and lands on the hash.
  function handleNavLinkClick(e: React.MouseEvent, href: string) {
    const hashIndex = href.indexOf("#");
    if (hashIndex === -1) return;
    const [path, hash] = [href.slice(0, hashIndex) || "/", href.slice(hashIndex)];
    if (pathname === path) {
      e.preventDefault();
      scrollToSelector(hash);
      setMenuOpen(false);
    }
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-all duration-300 sm:px-5 sm:pt-4",
      )}
    >
      <nav
        className={cn(
          "relative z-50 mx-auto flex h-14 max-w-[1500px] items-center justify-between rounded-full border pl-5 pr-2 transition-all duration-300 lg:h-16 lg:pl-6",
          scrolled || menuOpen
            ? "border-white/15 bg-[#0B0E15]/80 shadow-[0_18px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
        aria-label="Primary"
      >
        <Logo variant="light" priority />

        <ul className="hidden items-center gap-7 xl:gap-9 lg:flex">
          {NAV_LINKS.filter((link) => link.href !== "/").map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={(e) => handleNavLinkClick(e, link.href)}
                  className={cn(
                    "group relative text-sm font-medium transition-colors duration-200",
                    isActive ? "text-white" : "text-mist hover:text-white",
                  )}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -bottom-2 left-0 h-[2px] w-full origin-left rounded-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      isActive ? "scale-x-100" : "scale-x-0 hover-fine:group-hover:scale-x-100",
                    )}
                    style={{ background: "var(--gradient-primary)" }}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:block">
          <Button href="/contact" variant="primary" showArrow={false} className="!min-h-11 !px-6 !py-2 text-sm">
            Start a project
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full text-white lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-40 flex flex-col bg-navy-deep px-6 pb-[calc(env(safe-area-inset-bottom)+1.5rem)] pt-24 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden",
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none -translate-y-3 opacity-0",
        )}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-mesh" />
        <ul className="relative flex min-h-0 flex-1 flex-col justify-center overflow-y-auto">
          {NAV_LINKS.map((link, i) => {
            const isActive = pathname === link.href;
            return (
              <li
                key={link.href}
                className={cn(
                  "border-b border-white/10 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  menuOpen ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
                )}
                style={{ transitionDelay: menuOpen ? `${60 + i * 45}ms` : "0ms" }}
              >
                <Link
                  href={link.href}
                  onClick={(e) => handleNavLinkClick(e, link.href)}
                  className="flex min-h-[3.25rem] items-baseline gap-4 py-1.5 active:opacity-60"
                >
                  <span className="w-5 text-xs font-medium tabular-nums text-white/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={cn("font-display text-[clamp(1.6rem,7.6vw,2.4rem)] font-bold tracking-tight", isActive ? "text-blue-soft" : "text-white")}>
                    {link.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="relative mt-5 grid shrink-0 grid-cols-[1fr_auto] gap-3">
          <Button href="/contact" variant="primary" className="w-full">
            Start a project
          </Button>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25d366] text-white"
          >
            <WhatsAppIcon className="h-6 w-6" />
          </a>
        </div>
      </div>
    </header>
  );
}
