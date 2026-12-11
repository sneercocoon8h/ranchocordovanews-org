import type { CollectionEntry } from 'astro:content';

export const DESK_NAMES = {
  'city-council': 'City Council',
  'public-safety': 'Public Safety',
  schools: 'Schools',
  'growth-housing': 'Growth & Housing',
  business: 'Business',
  transportation: 'Transportation',
  records: 'Records',
  opinion: 'Opinion',
} as const;

export const LABELS = {
  'original-reporting': { text: 'Original reporting', className: 'label label-original' },
  'press-release': { text: 'Press release', className: 'label label-release' },
  'community-submission': { text: 'Community submission', className: 'label label-community' },
  sponsor: { text: 'Sponsor', className: 'label label-sponsor' },
  sample: { text: 'Sample', className: 'label label-sample' },
} as const;

export type StoryLabel = keyof typeof LABELS;

export function labelText(label: StoryLabel): string {
  return LABELS[label].text;
}

export function labelClass(label: StoryLabel): string {
  return LABELS[label].className;
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function authorSlug(value: string): string {
  const base = value.split('/').pop() || value;
  return base.replace(/\.mdx?$/, '');
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function authorInfo(value: string, authors: CollectionEntry<'authors'>[]) {
  const id = authorSlug(value);
  const found = authors.find((author) => author.id === id || author.data.name === value);
  if (!found) {
    return { name: value, href: '/authors/', published: false, id };
  }
  return {
    name: found.data.name,
    href: found.data.draft ? '/authors/' : `/authors/${found.id}/`,
    published: found.data.draft !== true,
    id: found.id,
    author: found,
  };
}

export const COMMUNITY_KINDS = {
  event: 'Event',
  announcement: 'Announcement',
  letter: 'Letter',
} as const;
