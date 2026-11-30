import { Link } from 'react-router-dom';
import { useSeo } from '@/hooks/useSeo';

export function Component() {
  useSeo({
    title: 'Page not found',
    description: 'This address does not match anything on the Splendid Valley Retreat site.',
    path: '/404',
    noindex: true,
  });

  return (
    <section className="section section--first min-h-[70svh]" data-enter>
      <div className="shell flex flex-col items-start gap-lg">
        <h1 className="enter">No path leads here.</h1>
        <p className="lead enter">The link may be old, or mistyped.</p>
        <div className="enter flex flex-wrap gap-sm">
          <Link to="/" className="btn">
            Go to the home page
          </Link>
        </div>
      </div>
    </section>
  );
}
