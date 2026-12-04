import { readFileSync } from 'node:fs';
import { load } from 'js-yaml';

export interface CvEntry {
  title: string;
  org: string;
  location?: string;
  start: string;
  end?: string;
  url?: string;
  highlights?: string[];
}

export interface Cv {
  name: string;
  headline: string;
  location?: string;
  email?: string;
  links: { label: string; url: string }[];
  summary: string;
  experience: CvEntry[];
  education: CvEntry[];
  skills: { group: string; items: string[] }[];
  awards: { title: string; detail?: string; url?: string }[];
  languages: { name: string; level: string }[];
  volunteer: { title: string; org: string; detail?: string }[];
  interests: string[];
}

export const cv = load(readFileSync('src/data/cv.yaml', 'utf8')) as Cv;
