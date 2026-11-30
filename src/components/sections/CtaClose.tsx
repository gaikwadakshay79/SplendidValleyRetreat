import { Link } from 'react-router-dom';
import { Reveal } from '@/components/motion/Reveal';
import { mainContact, whatsappHref } from '@/config/site';

interface CtaCloseProps {
  title?: string;
  line?: string;
}

/** The close of a page: one statement and the one action the site drives. */
export function CtaClose({
  title = 'Pick your dates. We will keep the tea hot.',
  line = 'Send your dates and we reply on WhatsApp or by phone.',
}: CtaCloseProps) {
  return (
    <section className="band mb-0!" aria-labelledby="close-title">
      <Reveal className="shell grid grid-cols-1 items-end gap-x-col gap-y-xl lg:grid-cols-12">
        <h2 id="close-title" className="statement max-w-[18ch] lg:col-span-7">
          {title}
        </h2>
        <div className="flex flex-col items-start gap-lg lg:col-span-4 lg:col-start-9">
          <p className="lead">{line}</p>
          <div className="flex flex-wrap gap-sm">
            <Link to="/contact" className="btn">
              Book your stay
            </Link>
            <a className="btn btn--line" href={whatsappHref(mainContact.phone)} target="_blank" rel="noreferrer">
              WhatsApp us
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
