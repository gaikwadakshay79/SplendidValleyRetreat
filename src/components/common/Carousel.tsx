import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef, useState } from 'react';
import type { MediaKey } from '@/types';
import { Frame, NoPhoto } from './Picture';

interface CarouselProps {
  images: MediaKey[];
  /** Names the set for screen readers, for example "Dormitory pictures". */
  label: string;
  sizes: string;
  /** Tailwind classes that size each picture, for example "aspect-[3/2]". */
  frameClassName?: string;
  /** Names the picture the retreat should supply for this slot. */
  slot?: string;
}

/**
 * One picture at a time. Swipe, scroll sideways, or use the buttons. With a
 * single picture it is a plain frame with no controls.
 */
export function Carousel({ images, label, sizes, frameClassName = '', slot }: CarouselProps) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  const [only] = images;
  if (!only) return <NoPhoto frameClassName={frameClassName} />;
  if (images.length === 1) return <Frame media={only} slot={slot} sizes={sizes} frameClassName={frameClassName} />;

  const show = (next: number) => {
    const element = track.current;
    if (!element) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollTo({ left: next * element.clientWidth, behavior: still ? 'auto' : 'smooth' });
  };

  const onScroll = () => {
    const element = track.current;
    if (element) setIndex(Math.round(element.scrollLeft / element.clientWidth));
  };

  return (
    <section className="carousel" aria-roledescription="carousel" aria-label={label}>
      <ul ref={track} className="carousel__track" onScroll={onScroll}>
        {images.map((key, position) => (
          <li
            key={key}
            className="carousel__slide"
            aria-roledescription="slide"
            aria-label={`${position + 1} of ${images.length}`}
            inert={position !== index}
          >
            <Frame media={key} slot={slot} sizes={sizes} frameClassName={frameClassName} />
          </li>
        ))}
      </ul>
      <div className="carousel__controls">
        <button
          type="button"
          className="icon-btn icon-btn--solid"
          aria-label="Previous picture"
          disabled={index === 0}
          onClick={() => show(index - 1)}
        >
          <ChevronLeft size={20} strokeWidth={1.5} aria-hidden="true" />
        </button>
        <span className="carousel__count num" aria-live="polite">
          {index + 1} of {images.length}
        </span>
        <button
          type="button"
          className="icon-btn icon-btn--solid"
          aria-label="Next picture"
          disabled={index === images.length - 1}
          onClick={() => show(index + 1)}
        >
          <ChevronRight size={20} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
