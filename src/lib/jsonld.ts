import { absolute, origin, site } from './site';

export interface PageMeta {
  title: string;
  description: string;
  path: string;
}

export function pageGraph(page: PageMeta, extra: Record<string, unknown>[] = []) {
  const pageUrl = absolute(page.path);
  const orgId = `${origin()}/#organization`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'NewsMediaOrganization',
        '@id': orgId,
        name: site.name,
        url: `${origin()}/`,
        ...(site.emailLive ? { email: site.email } : {}),
        publishingPrinciples: absolute('/standards/'),
        masthead: absolute('/masthead/'),
        ethicsPolicy: absolute('/standards/'),
        areaServed: {
          '@type': 'City',
          name: site.city,
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${origin()}/#website`,
        url: `${origin()}/`,
        name: site.name,
        publisher: { '@id': orgId },
        inLanguage: site.language,
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: page.title,
        description: page.description,
        isPartOf: { '@id': `${origin()}/#website` },
        inLanguage: site.language,
      },
      ...extra,
    ],
  };
}

export function templateArticle() {
  const url = absolute('/story-template/');
  return {
    '@type': 'NewsArticle',
    '@id': `${url}#article`,
    headline: 'Story headline — coming soon',
    description: 'Template only. This is not a published story.',
    isAccessibleForFree: true,
    mainEntityOfPage: url,
    author: {
      '@type': 'Person',
      name: 'Author — coming soon',
      url: absolute('/authors/'),
    },
    publisher: { '@id': `${origin()}/#organization` },
  };
}

export interface ArticleJsonOptions {
  title: string;
  description: string;
  path: string;
  date: Date;
  authorName: string;
  authorUrl: string;
  image?: string;
}

export function newsArticle(options: ArticleJsonOptions) {
  const url = absolute(options.path);
  const image = options.image ? absolute(options.image) : '';
  return {
    '@type': 'NewsArticle',
    '@id': `${url}#article`,
    headline: options.title,
    description: options.description,
    datePublished: utcDate(options.date),
    isAccessibleForFree: true,
    mainEntityOfPage: url,
    ...(image ? { image } : {}),
    author: {
      '@type': 'Person',
      name: options.authorName,
      url: options.authorUrl,
    },
    publisher: { '@id': `${origin()}/#organization` },
  };
}

export function utcDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
