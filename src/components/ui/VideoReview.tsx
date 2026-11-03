"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { PATTATH_VIDEO } from "@/lib/data/testimonials";

/** The client's video, untouched. Nothing downloads until the visitor presses play. */
export function VideoReview() {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  return (
    <figure className="mx-auto w-full max-w-[370px]">
      <div className="relative overflow-hidden rounded-[2.2rem] border-[7px] border-[#0B0E15] bg-[#0B0E15] shadow-[0_50px_100px_-30px_rgba(8,27,84,0.75)]">
        <video
          ref={ref}
          className="block aspect-[394/848] w-full bg-black object-cover"
          src={PATTATH_VIDEO.src}
          poster={PATTATH_VIDEO.poster}
          preload="none"
          playsInline
          controls={started}
          onPlay={() => setStarted(true)}
          aria-label={`Video review from ${PATTATH_VIDEO.business}`}
        />
        {!started && (
          <button
            type="button"
            onClick={() => {
              setStarted(true);
              void ref.current?.play();
            }}
            aria-label={`Play the video review from ${PATTATH_VIDEO.business}`}
            className="group absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/55 via-transparent to-transparent"
          >
            <span className="play-pulse flex h-24 w-24 items-center justify-center rounded-full bg-white text-navy-deep transition-transform duration-300 group-hover:scale-110">
              <Play className="ml-1 h-9 w-9 fill-current" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-6 text-center text-white">
        <p className="font-display text-xl font-bold">{PATTATH_VIDEO.business}</p>
        <p className="mt-1 text-sm text-white/75">Video review / {PATTATH_VIDEO.location}</p>
      </figcaption>
    </figure>
  );
}
