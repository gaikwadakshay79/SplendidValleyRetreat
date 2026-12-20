import { business } from './business.ts';
import { contacts } from './contacts.ts';
import { menu } from './menu.ts';
import { policies } from './policies.ts';
import { rooms } from './rooms.ts';
import { charges, fromPrice } from './charges.ts';
import { seoExtras, type PageSeo } from './seo.ts';

/**
 * Structured data (schema.org) for each page. scripts/postbuild.mjs writes it
 * into the page's static HTML. Only facts the site itself shows go in here: no
 * ratings, reviews or prices that are not confirmed.
 */
type Json = Record<string, unknown>;

const tel = (phone: string) => phone.replace(/\s/g, '');

/** Only prices the site itself shows: none while content/charges.json hides them. */
function priceRange(): Json {
  const prices = rooms.filter((room) => !room.comingSoon).map(fromPrice).filter((price): price is number => price !== null);
  if (!prices.length) return {};
  return { priceRange: `${charges.currency} ${Math.min(...prices)}–${Math.max(...prices)}` };
}

/** Each room's starting price, as an offer of the retreat. */
function offers(site: string): Json {
  const priced = rooms.flatMap((room) => {
    const price = fromPrice(room);
    return price === null || room.comingSoon ? [] : [{ room, price }];
  });
  if (!priced.length) return {};
  return {
    makesOffer: priced.map(({ room, price }) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'HotelRoom', name: room.name, url: `${site}/rooms#${room.id}` },
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price,
        priceCurrency: charges.currency,
        unitText: charges.basis,
      },
    })),
  };
}

function lodging(site: string): Json {
  return {
    '@type': ['Resort', 'LocalBusiness'],
    '@id': `${site}/#retreat`,
    name: business.name,
    alternateName: [`${business.shortName} ${business.place}`, `${business.name} ${business.place} Forest`],
    url: `${site}/`,
    description: business.description,
    slogan: business.tagline,
    logo: `${site}/brand/logo.png`,
    image: seoExtras.structuredDataImages.map((key) => `${site}/media/${key}-1200.jpg`),
    telephone: tel(contacts[0].phone),
    email: business.email || undefined,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.line,
      addressLocality: business.address.town,
      postalCode: business.address.postcode,
      addressRegion: business.address.state,
      addressCountry: business.address.country,
    },
    geo: { '@type': 'GeoCoordinates', ...business.geo },
    hasMap: business.mapUrl,
    areaServed: business.areaServed.map((place) => ({ '@type': place.type, name: place.name })),
    containedInPlace: { '@type': 'Place', name: business.region.name },
    keywords: seoExtras.keywords,
    touristType: seoExtras.touristType,
    sameAs: [business.instagram.url],
    currenciesAccepted: charges.currency,
    ...priceRange(),
    ...offers(site),
    checkinTime: business.checkIn.iso,
    checkoutTime: business.checkOut.iso,
    petsAllowed: business.petsAllowed,
    numberOfRooms: rooms.filter((room) => !room.comingSoon).reduce((sum, room) => sum + room.units, 0),
    amenityFeature: business.amenities.map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
    contactPoint: contacts.map((person) => ({
      '@type': 'ContactPoint',
      contactType: 'reservations',
      name: person.name,
      telephone: tel(person.phone),
      areaServed: 'IN',
    })),
  };
}

const roomList = (site: string): Json => ({
  '@type': 'ItemList',
  name: `Rooms at ${business.name}`,
  itemListElement: rooms.filter((room) => !room.comingSoon).map((room, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'Accommodation',
      name: room.name,
      description: room.summary,
      url: `${site}/rooms#${room.id}`,
      occupancy: { '@type': 'QuantitativeValue', value: room.guests, unitText: 'guests' },
      amenityFeature: room.amenities.map((item) => ({ '@type': 'LocationFeatureSpecification', name: item.label, value: true })),
      containedInPlace: { '@id': `${site}/#retreat` },
    },
  })),
});

const restaurantMenu = (site: string): Json => ({
  '@type': 'Menu',
  name: `${business.name} menu`,
  url: `${site}/dining`,
  inLanguage: 'en-IN',
  hasMenuSection: menu.flatMap((group) =>
    group.courses.map((course) => ({
      '@type': 'MenuSection',
      name: `${group.label}: ${course.title}`,
      hasMenuItem: course.dishes.map((dish) => ({
        '@type': 'MenuItem',
        name: dish.name,
        description: dish.line,
        ...(group.id === 'veg' ? { suitableForDiet: 'https://schema.org/VegetarianDiet' } : {}),
      })),
    })),
  ),
});

export function schemaFor(page: PageSeo, site: string): Json {
  const url = page.path === '/' ? `${site}/` : `${site}${page.path}`;
  const graph: Json[] = [
    { '@type': 'WebSite', '@id': `${site}/#website`, url: `${site}/`, name: business.name, inLanguage: 'en-IN', publisher: { '@id': `${site}/#retreat` } },
    lodging(site),
    {
      '@type': 'WebPage',
      '@id': `${url}#page`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: 'en-IN',
      isPartOf: { '@id': `${site}/#website` },
      about: { '@id': `${site}/#retreat` },
    },
  ];
  if (page.path !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site}/` },
        { '@type': 'ListItem', position: 2, name: page.crumb, item: url },
      ],
    });
  }
  if (page.path === '/rooms') graph.push(roomList(site));
  if (page.path === '/dining') graph.push(restaurantMenu(site));
  if (page.path === '/contact') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: policies.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
