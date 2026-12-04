"use client";

import NextLink, { useLinkStatus } from "next/link";
import { useState } from "react";

/**
 * Link for CRM pages. Next's own Link asks the server for every link that
 * scrolls into view — on a 100-row list that is hundreds of requests. This one
 * loads a page only when you point at (or touch) its link, which is early
 * enough for it to open almost at once. `eager` (the sidebar) also keeps the
 * loading placeholder ready.
 */
export default function HoverLink({ eager = false, children, onPointerEnter, onTouchStart, onFocus, ...props }: React.ComponentProps<typeof NextLink> & { eager?: boolean }) {
  const [hot, setHot] = useState(false);
  return (
    <NextLink
      {...props}
      prefetch={hot ? true : eager ? null : false}
      onPointerEnter={(e) => { setHot(true); onPointerEnter?.(e); }}
      onTouchStart={(e) => { setHot(true); onTouchStart?.(e); }}
      onFocus={(e) => { setHot(true); onFocus?.(e); }}
    >
      {children}
      <Progress />
    </NextLink>
  );
}

/** Thin bar at the top of the screen while the tapped page is on its way. */
function Progress() {
  const { pending } = useLinkStatus();
  return pending ? <span className="crm-progress" aria-hidden /> : null;
}
