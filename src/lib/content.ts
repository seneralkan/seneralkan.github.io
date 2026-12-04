import { getCollection } from 'astro:content';

export async function getPosts() {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getProjects() {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}

/** ISO calendar date, e.g. 2026-12-04. Front-matter dates are parsed as UTC midnight. */
export function formatDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

/** CV range from "YYYY-MM" strings, e.g. "2021-10 – present". */
export function formatRange(start: string, end?: string) {
  return `${start} – ${end ?? 'present'}`;
}

export function readingTime(body = '') {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 220))} min read`;
}
