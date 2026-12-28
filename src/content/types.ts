import type { ImageMetadata } from "astro";
import type { IconName } from "../components/icons";
import type { Localized } from "../i18n";

export interface Project {
  /** The address of the page: /projects/<slug> */
  slug: string;
  name: string;
  /** A few words for the page title, after the name. */
  tagline: Localized;
  /** The project's own logo. Leave out if it has none. */
  logo?: ImageMetadata;
  /** Stands in for a missing logo. */
  icon?: IconName;
  /** One sentence. Also the search result's description. */
  summary: Localized;
  /** A paragraph or two on what it is and why it exists. */
  story: Localized[];
  highlights: { title: Localized; text: Localized }[];
  stack: string[];
  /** `finished` is done, but has no public release. */
  status: "live" | "alpha" | "building" | "finished";
  /** `closed` stays closed. `private` only says that the code can't be seen today. */
  source: "open" | "closed" | "private";
  /** Anyone can use it today without paying. */
  free?: true;
  /** Sold, or made to be sold. */
  commercial?: true;
  /** What happens to it now. Leave out if nothing more is planned. */
  updates?: "active" | "occasional";
  since: number;
  license?: string;
  platforms?: Localized;
  /** Schema.org category of an app. Leave out for code such as libraries and configurations. */
  appCategory?: string;
  links: { site?: string; docs?: string; source?: string };
  cover?: { src: ImageMetadata; alt: Localized };
  /** `date` is the day it was published, as YYYY-MM-DD. */
  video?: { src: string; label: Localized; date: string };
  screens?: { src: ImageMetadata; alt: Localized }[];
  /** Small print under the pictures, such as a credit. */
  note?: Localized;
}

export interface Job {
  company: Localized;
  role: Localized;
  period: Localized;
  kind: Localized;
  points: Localized[];
  stack: string[];
  product?: {
    name: string;
    url: string;
    logo: ImageMetadata;
    text: Localized;
    screens: { src: ImageMetadata; alt: Localized }[];
  };
}

export interface School {
  name: Localized;
  degree: Localized;
  period: Localized;
}

export interface SkillGroup {
  title: Localized;
  items: string[];
}
