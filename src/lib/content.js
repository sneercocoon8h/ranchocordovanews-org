import { readdirSync } from "node:fs";
import { join } from "node:path";
import { getCollection, render } from "astro:content";
import { authorId, deskBySlug, labels, neighborhoodBySlug } from "../../site.config.mjs";

function collectionHasEntries(name) {
  try {
    return readdirSync(join(process.cwd(), "src/content", name)).some((file) => file.endsWith(".md"));
  } catch {
    return false;
  }
}

export function isPublic(entry) {
  return entry?.data?.draft !== true;
}

export async function publishedStories() {
  const all = await getCollection("stories");
  return all
    .filter(isPublic)
    .sort((a, b) => String(b.data.date).localeCompare(String(a.data.date)));
}

export async function publishedCommunity() {
  if (!collectionHasEntries("community")) return [];
  const all = await getCollection("community");
  return all
    .filter(isPublic)
    .sort((a, b) => String(b.data.date).localeCompare(String(a.data.date)));
}

export async function recordsProjects() {
  if (!collectionHasEntries("records")) return [];
  const all = await getCollection("records");
  return all.sort((a, b) => String(b.data.last_update).localeCompare(String(a.data.last_update)));
}

export async function allAuthors() {
  const all = await getCollection("authors");
  return all.sort((a, b) => a.data.name.localeCompare(b.data.name));
}

export function findAuthor(authors, value) {
  const id = authorId(value);
  if (!id) return undefined;
  return authors.find((author) => author.id === id || authorId(author.id) === id);
}

export function labelInfo(slug) {
  return labels[slug] || { name: slug || "", className: "label-soon" };
}

export function deskLabel(slug) {
  return deskBySlug(slug)?.label || slug || "";
}

export function placeLabels(slugs = []) {
  return slugs.map((slug) => neighborhoodBySlug(slug)?.label || slug);
}

export function formatDate(value) {
  if (!value) return "";
  const iso = String(value).slice(0, 10);
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return String(value);
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function isoDate(value) {
  if (!value) return "";
  return String(value).slice(0, 10);
}

export function hasPublicRecord(record) {
  if (!record) return false;
  return Boolean(
    record.source_title ||
      record.source_id ||
      record.direct_link ||
      record.deadline_date ||
      record.deadline_time ||
      record.deadline_location,
  );
}

export function storiesForDesks(stories, desks) {
  const wanted = new Set(desks);
  return stories.filter((story) => wanted.has(story.data.desk));
}

export async function storyContent(story) {
  return render(story);
}

export function absolute(origin, path) {
  return new URL(path, origin.endsWith("/") ? origin : `${origin}/`).href;
}
