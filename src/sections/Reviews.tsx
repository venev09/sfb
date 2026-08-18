import { REVIEWS } from "../data/reviews";
import { SectionHeading } from "../components/SectionHeading";
import { StarRating } from "../components/StarRating";

const LOOPED_REVIEWS = [...REVIEWS, ...REVIEWS];

export function Reviews() {
  return (
    <section id="reviews" className="bg-bg px-4 sm:px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Какво казват клиентите"
          title="Отзиви"
        />

        <div className="reviews-marquee-shell relative mt-12 overflow-hidden rounded-[2rem] border border-border bg-surface/90 px-4 py-6 shadow-[0_30px_80px_rgba(0,0,0,0.25)] sm:px-6">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-bg via-bg/80 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-bg via-bg/80 to-transparent" />

          <div className="reviews-marquee-track flex w-max gap-4">
            {LOOPED_REVIEWS.map((review, index) => (
              <article
                key={`${review.id}-${index}`}
                className="flex w-[280px] shrink-0 flex-col gap-4 rounded-2xl border border-border bg-surface-light p-5 text-left"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-fg normal-case tracking-normal">
                      {review.name}
                    </h3>
                    <p className="text-xs uppercase tracking-[0.2em] text-fg/45">Потвърдено посещение</p>
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-bg text-sm font-semibold text-gold">
                    {review.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                </div>

                <StarRating rating={5} />

                <p className="text-sm leading-6 text-fg/80">{review.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}