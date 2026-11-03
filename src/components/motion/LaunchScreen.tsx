"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { thumb } from "@/lib/data/projects";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "webora-launch-seen";

/**
 * Inline, runs before first paint. Returning visitors and reduced-motion users
 * never see the launch; everyone else gets `launch-active`, which holds the
 * hero headline back until the doors open.
 */
export const LAUNCH_BOOTSTRAP = `try{var d=document.documentElement;if(sessionStorage.getItem("${STORAGE_KEY}")==="1"||matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("launch-skip")}else{d.classList.add("launch-active")}}catch(e){}`;

const EXIT_AT_MS = 4300;
const DOORS_MS = 900;

/** [site, x, y, start delay in ms]: positions orbit the centre, clear of the wordmark. */
const FLIGHT: [string, number, number, number][] = [
  ["adithya", -36, -30, 900],
  ["msp", 36, 26, 1000],
  ["pattath", 34, -30, 1140],
  ["vr-homestay", -36, 28, 1260],
  ["aframe-retreat", -14, -40, 1400],
  ["kids-store", 14, 40, 1520],
  ["gym-one", 44, -4, 1660],
  ["interior-studio", -44, 2, 1780],
  ["salon", 18, -40, 1940],
  ["backwater-homestay", -18, 40, 2100],
  ["family-fitness", 38, 30, 2280],
  ["vr-homestay", -38, -26, 2460],
  ["msp", 40, -24, 2620],
  ["interior-studio", -34, 32, 2780],
];

const WORD = "WEBORA".split("");
const MERIDIANS = [90, 68, 44, 20];
const PARALLELS = [-66, -33, 0, 33, 66];

export function LaunchScreen() {
  const [phase, setPhase] = useState<"play" | "exit" | "gone">("play");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const exit = useCallback(() => {
    timers.current.forEach(clearTimeout);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Non-fatal: the launch simply plays again on the next visit.
    }
    document.documentElement.classList.remove("launch-active");
    document.body.style.overflow = "";
    setPhase("exit");
    timers.current = [setTimeout(() => setPhase("gone"), DOORS_MS + 100)];
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains("launch-skip") || !root.classList.contains("launch-active")) {
      timers.current = [setTimeout(() => setPhase("gone"), 0)];
      return;
    }
    document.body.style.overflow = "hidden";
    // The CSS timeline started at first paint, so measure from page start, not hydration.
    timers.current = [setTimeout(exit, Math.max(0, EXIT_AT_MS - performance.now()))];
    const pending = timers;
    return () => {
      pending.current.forEach(clearTimeout);
      document.body.style.overflow = "";
    };
  }, [exit]);

  if (phase === "gone") return null;

  return (
    <div role="presentation" className={cn("launch", phase === "exit" && "launch-exit")}>
      <div className="launch-door launch-door-top" />
      <div className="launch-door launch-door-bottom" />
      <span aria-hidden="true" className="launch-seam" />

      <div aria-hidden="true" className="launch-stage">
        <svg className="launch-globe" viewBox="-110 -110 220 220" fill="none">
          <circle r="100" pathLength={1} />
          {MERIDIANS.map((rx) => (
            <ellipse key={rx} rx={rx} ry="100" pathLength={1} />
          ))}
          {PARALLELS.map((y) => {
            const rx = Math.round(Math.sqrt(100 * 100 - y * y));
            return <ellipse key={y} cy={y} rx={rx} ry={Math.round(rx * 0.14)} pathLength={1} />;
          })}
        </svg>
        <div className="launch-mark">
          <Image src="/logo-mark.png" alt="" fill sizes="(min-width: 640px) 160px, 112px" priority className="object-contain" />
        </div>

        <div className="launch-tunnel">
          {FLIGHT.map(([slug, x, y, delay], i) => (
            <Image
              key={i}
              src={thumb(slug)}
              alt=""
              width={640}
              height={400}
              unoptimized
              priority
              className="launch-shot"
              style={
                {
                  "--x": `${x}vw`,
                  "--y": `${y}vh`,
                  animationDelay: `${delay}ms`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        <div className="launch-copy">
          <p className="launch-word">
            {WORD.map((ch, i) => (
              <span key={i} className="launch-letter-mask">
                <span style={{ animationDelay: `${1250 + i * 70}ms` }}>{ch}</span>
              </span>
            ))}
          </p>
          <p className="launch-tag">
            <span className="launch-tag-line">
              <span style={{ animationDelay: "2200ms" }}>We build websites</span>
            </span>{" "}
            <span className="launch-tag-line">
              <span className="font-serif-accent" style={{ animationDelay: "2320ms" }}>that grow brands.</span>
            </span>
          </p>
        </div>

        <div className="launch-progress">
          <span className="launch-count" />
          <span className="launch-bar" />
        </div>
      </div>

      {phase === "play" && (
        <button type="button" onClick={exit} className="launch-skip-btn">
          Skip
        </button>
      )}
    </div>
  );
}
