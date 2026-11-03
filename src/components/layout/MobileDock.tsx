"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/SocialIcons";
import { PHONE_TEL, WHATSAPP_LINK } from "@/lib/constants";
import { cn } from "@/lib/utils";

/** Phone-only action bar: always one thumb away from a conversation. */
export function MobileDock() {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onContact = pathname === "/contact";

  return (
    <div
      className={cn(
        "fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] z-[60] flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0B0E15]/90 p-1.5 shadow-[0_18px_44px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden",
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0",
      )}
    >
      {onContact ? (
        <a href={`tel:${PHONE_TEL}`} className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-navy-deep active:scale-[0.98]">
          <Phone className="h-4 w-4" aria-hidden="true" /> Call us now
        </a>
      ) : (
        <Link href="/contact" className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-navy-deep active:scale-[0.98]">
          Start a project <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with WEBORA on WhatsApp"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#25d366] text-white active:scale-95"
      >
        <WhatsAppIcon className="h-6 w-6" />
      </a>
    </div>
  );
}
