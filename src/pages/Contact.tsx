import { useSearchParams } from 'react-router-dom';
import { AntdProvider } from '@/app/AntdProvider';
import { BookingForm } from '@/components/sections/BookingForm';
import { PageHero } from '@/components/sections/PageHero';
import { People } from '@/components/sections/People';
import { siteConfig } from '@/config/site';
import { pageSeo } from '@/data/seo';
import { useSeo } from '@/hooks/useSeo';

export function Component() {
  useSeo(pageSeo.contact);
  const [searchParams] = useSearchParams();
  const { address, email } = siteConfig;

  return (
    <>
      <PageHero title="Book your stay." lead="Send your dates, or call any one of us." />
      <section className="pb-3xl" aria-label="Booking">
        <div className="shell grid grid-cols-1 gap-x-col gap-y-2xl lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-title!">Your dates</h2>
            <div className="mt-lg">
              <AntdProvider>
                <BookingForm initialRoom={searchParams.get('room')} />
              </AntdProvider>
            </div>
          </div>
          <div className="flex flex-col gap-xl lg:col-span-4 lg:col-start-9">
            <div>
              <h2 className="text-title!">Reservations</h2>
              <div className="mt-md">
                <People />
              </div>
            </div>
            <div className="flex flex-col items-start gap-sm text-md">
              <h2 className="text-title!">Find us</h2>
              <address className="not-italic">
                {address.line}, {address.town} {address.postcode}
              </address>
              <a className="link" href={siteConfig.mapUrl} target="_blank" rel="noreferrer">
                Open the map
              </a>
              <a className="link break-words" href={`mailto:${email}`}>
                {email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
