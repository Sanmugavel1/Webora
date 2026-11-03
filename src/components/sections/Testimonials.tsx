import { Reveal } from "@/components/motion/Reveal";
import { VideoReview } from "@/components/ui/VideoReview";
import { ADITHYA_REVIEW, VR_REVIEW } from "@/lib/data/testimonials";

/** The clients' own words on a bright stage. All copy here is verbatim. */
export function Testimonials() {
  return (
    <section id="reviews" className="relative scroll-mt-16 overflow-hidden bg-[#F2F4F9] py-20 text-navy-deep sm:py-32">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="eyebrow mb-5 text-xs font-semibold uppercase text-blue">Client reviews</p>
          <h2 className="display-lg">
            Don&rsquo;t take our word for it.
            <br />
            <span className="accent !text-blue">Take theirs.</span>
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <div className="review-video-stage lg:sticky lg:top-24">
              <VideoReview />
            </div>
          </Reveal>

          <div className="flex flex-col gap-6 lg:col-span-7 lg:gap-10">
            <Reveal>
              <figure className="review-card">
                <span aria-hidden="true" className="review-mark">&ldquo;</span>
                <blockquote>
                  <p className="font-display text-[clamp(1.9rem,3.5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.025em]">
                    {ADITHYA_REVIEW.lead}
                  </p>
                  {ADITHYA_REVIEW.rest.map((para) => (
                    <p key={para} className="mt-6 text-lg leading-relaxed text-navy-deep/70">
                      {para}
                    </p>
                  ))}
                </blockquote>
                <figcaption className="mt-8 border-t border-navy-deep/10 pt-5">
                  <p className="font-display text-lg font-bold">{ADITHYA_REVIEW.author}</p>
                  <p className="text-sm text-navy-deep/60">{ADITHYA_REVIEW.business}</p>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal>
              <figure className="review-card !bg-navy-deep !text-white">
                <span aria-hidden="true" className="review-mark !text-blue-soft">&ldquo;</span>
                <blockquote>
                  <p className="font-display text-[clamp(1.9rem,3.5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.025em]">
                    {VR_REVIEW.lead}
                  </p>
                </blockquote>
                <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {VR_REVIEW.highlights.map((h) => (
                    <li key={h} className="rounded-2xl border border-white/15 px-5 py-4 text-base font-medium leading-snug">
                      {h}
                    </li>
                  ))}
                </ul>
                <details className="review-letter mt-7">
                  <summary>Read the full review</summary>
                  <div className="mt-5 space-y-4 text-base leading-relaxed text-white/75">
                    {VR_REVIEW.letter.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                </details>
                <figcaption className="mt-8 border-t border-white/15 pt-5">
                  <p className="font-display text-lg font-bold">{VR_REVIEW.business}</p>
                  <p className="text-sm text-white/60">{VR_REVIEW.location}</p>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Short verbatim proof for pages where the full wall would be too much. */
export function ReviewStrip() {
  return (
    <section className="bg-[#F2F4F9] py-16 text-navy-deep sm:py-20">
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-6 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <figure className="h-full rounded-3xl bg-white p-8 sm:p-10">
            <blockquote className="font-display text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
              &ldquo;Highly recommended.&rdquo;
            </blockquote>
            <figcaption className="mt-5 text-sm text-navy-deep/60">
              {ADITHYA_REVIEW.author}, {ADITHYA_REVIEW.business}
            </figcaption>
          </figure>
        </Reveal>
        <Reveal delay={0.1}>
          <figure className="h-full rounded-3xl bg-white p-8 sm:p-10">
            <blockquote className="font-display text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
              &ldquo;Keep up the excellent work!&rdquo;
            </blockquote>
            <figcaption className="mt-5 text-sm text-navy-deep/60">
              {VR_REVIEW.business}, {VR_REVIEW.location}
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
