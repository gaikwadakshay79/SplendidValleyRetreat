import { Icon } from '@/components/common/Icon';
import { Reveal } from '@/components/motion/Reveal';
import { siteConfig } from '@/config/site';
import { reviews } from '@/data/reviews';

/** The Google rating and a few guests in their own words, with the way to read every review. */
export function Reviews() {
  const { google } = siteConfig;
  return (
    <section className="section" aria-labelledby="reviews-title">
      <div className="shell grid grid-cols-1 gap-x-col gap-y-xl lg:grid-cols-12">
        <Reveal className="flex flex-col items-start gap-md lg:col-span-4">
          <h2 id="reviews-title">What guests say</h2>
          <p className="rating">
            <span className="rating__score num">{google.rating}</span>
            <span className="rating__stars" aria-hidden="true">
              {Array.from({ length: 5 }, (_, index) => (
                <Icon key={index} name="star" size={18} />
              ))}
            </span>
            <span className="label">
              {google.count} reviews on Google, {google.asOf}
            </span>
          </p>
          <a className="link text-md" href={google.url} target="_blank" rel="noreferrer">
            Read every review on Google
          </a>
        </Reveal>
        <ul className="grid grid-cols-1 gap-lg md:grid-cols-3 lg:col-span-8">
          {reviews.map((review, index) => (
            <Reveal as="li" key={review.name} index={index} className="quote">
              <blockquote>
                <p>“{review.text}”</p>
              </blockquote>
              <p className="quote__by">
                <span className="text-ink">{review.name}</span>
                <span className="label">{review.trip ?? 'Guest'}</span>
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
