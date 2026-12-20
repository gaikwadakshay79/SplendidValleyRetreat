import data from '../../content/seo.json' with { type: 'json' };

/**
 * Titles and descriptions of the fixed pages. Edit content/seo.json. Read by
 * src/hooks/useSeo.ts and by scripts/postbuild.mjs.
 */
export interface PageSeo {
  path: string;
  /** Under about 60 characters, so search results show it whole. */
  title: string;
  /** About 120 to 155 characters. */
  description: string;
  /** Short name in breadcrumbs. */
  crumb: string;
  /** Media key of the link preview. Without one, the logo card (/brand/share.jpg) is used. */
  image?: string;
  noindex?: boolean;
}

export type PageKey = 'home' | 'rooms' | 'dining' | 'amenities' | 'contact' | 'terms' | 'privacy' | 'credits';

export const siteName: string = data.siteName;
export const pageSeo = data.pages as Record<PageKey, PageSeo>;
export const seoExtras = {
  keywords: data.keywords,
  touristType: data.touristType,
  structuredDataImages: data.structuredDataImages,
  aiCrawlers: data.aiCrawlers,
};

export function formatTitle(title: string): string {
  return title.includes(siteName) ? title : `${title}${data.titleSuffix}`;
}
