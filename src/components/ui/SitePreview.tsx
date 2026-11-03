import Image from "next/image";
import { cn } from "@/lib/utils";

interface SitePreviewProps {
  full: string;
  alt: string;
  label: string;
  className?: string;
  /** Slowly scroll through the whole page when the surrounding .group is hovered. */
  dark?: boolean;
}

/** A browser window showing a long page capture that travels on hover. */
export function SitePreview({ full, alt, label, className, dark = true }: SitePreviewProps) {
  return (
    <div
      className={cn(
        "site-preview flex flex-col overflow-hidden rounded-2xl shadow-[0_40px_90px_-30px_rgba(0,0,0,0.65)] ring-1",
        dark ? "bg-[#10131B] ring-white/15" : "bg-white ring-black/10",
        className,
      )}
    >
      <div className={cn("flex h-9 shrink-0 items-center gap-1.5 px-3.5", dark ? "text-white/60" : "text-black/55")}>
        <span className="h-2.5 w-2.5 rounded-full bg-current opacity-30" />
        <span className="h-2.5 w-2.5 rounded-full bg-current opacity-30" />
        <span className="h-2.5 w-2.5 rounded-full bg-current opacity-30" />
        <span className="ml-3 truncate text-[11px] font-medium tracking-wide">{label}</span>
      </div>
      <div className="site-preview-viewport relative min-h-0 flex-1 overflow-hidden">
        <Image
          src={full}
          alt={alt}
          width={1000}
          height={4000}
          unoptimized
          loading="lazy"
          className="site-preview-page h-auto w-full"
        />
      </div>
    </div>
  );
}
