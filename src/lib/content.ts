import { getCollection, type CollectionEntry } from 'astro:content';
import { authorSlug } from './format';

export type Story = CollectionEntry<'stories'>;
export type Author = CollectionEntry<'authors'>;
export type CommunityPost = CollectionEntry<'community'>;

function byDateDesc<T extends { id: string; data: { date: Date } }>(a: T, b: T): number {
  return b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id);
}

export async function getPublishedStories(): Promise<Story[]> {
  const stories = await getCollection('stories', ({ data }) => data.draft !== true);
  return stories.sort(byDateDesc);
}

export async function getAllAuthors(): Promise<Author[]> {
  return getCollection('authors');
}

export async function getPublishedAuthors(): Promise<Author[]> {
  const authors = await getCollection('authors', ({ data }) => data.draft !== true);
  return authors.sort((a, b) => a.data.name.localeCompare(b.data.name) || a.id.localeCompare(b.id));
}

export async function getPublishedPosts(): Promise<CommunityPost[]> {
  const posts = await getCollection('community', ({ data }) => data.draft !== true);
  return posts.sort(byDateDesc);
}

export function storiesForDesk(stories: Story[], desk: string): Story[] {
  return stories.filter((story) => story.data.desk === desk);
}

export function storiesForAuthor(stories: Story[], id: string): Story[] {
  return stories.filter((story) => authorSlug(story.data.author) === id);
}
