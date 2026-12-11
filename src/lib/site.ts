import siteConfig from '../../site.config.json';

export const site = siteConfig;

export function origin(): string {
  return site.origin.replace(/\/$/, '');
}

export function absolute(pathname: string): string {
  if (/^https?:\/\//.test(pathname)) return pathname;
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return origin() + path;
}

export function ogImageAlt(): string {
  return `Nameplate for ${site.name}, independent local news in ${site.city}, ${site.region}.`;
}
