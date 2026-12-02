import { mainContact, phoneHref, siteConfig } from '@/config/site';

export interface LegalSection {
  title: string;
  body: string[];
}

/** The Terms and Privacy pages: short titled sections, then how to reach us. */
export function LegalSections({ sections, label }: { sections: LegalSection[]; label: string }) {
  return (
    <section className="pb-3xl" aria-label={label}>
      <div className="shell">
        <div className="flex max-w-[44rem] flex-col gap-xl">
          {sections.map((section) => (
            <div key={section.title} className="flex flex-col gap-sm">
              <h2 className="text-xl">{section.title}</h2>
              {section.body.map((line) => (
                <p key={line} className="text-md text-ink-2">
                  {line}
                </p>
              ))}
            </div>
          ))}
          <p className="text-md">
            Questions? Email{' '}
            <a className="link" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>{' '}
            or call{' '}
            <a className="link num" href={phoneHref(mainContact.phone)}>
              {mainContact.phone}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
