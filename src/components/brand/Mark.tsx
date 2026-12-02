/* The header mark is a WebP render of emblem-small.svg at twice its shown height: 9 KB instead of 24 KB. */
import emblem from '@/assets/brand/emblem-small.webp';
import logo from '@/assets/brand/logo.svg';

interface MarkProps {
  className?: string;
}

/** The logo's picture without its words: sun, peaks, SVR, pines and the stag. For small sizes. */
export function LogoMark({ className }: MarkProps) {
  return <img className={className} src={emblem} width={548} height={266} alt="" />;
}

/** The whole logo, with its two lines of words. */
export function LogoFull({ className }: MarkProps) {
  return (
    <img className={className} src={logo} width={548} height={358} alt="Splendid Valley Retreat, Panshet Forest" loading="lazy" decoding="async" />
  );
}
