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
  status: "live" | "alpha" | "maintained" | "building" | "finished";
  /** Neither the code nor the product can be opened yet; the page says so. */
  private?: true;
  since: number;
  license?: string;
  platforms?: Localized;
  /** Schema.org category of an app. Leave out for code such as libraries and configurations. */
  appCategory?: string;
  links: { site?: string; docs?: string; source?: string };
  cover?: { src: ImageMetadata; alt: Localized };
  video?: { src: string; label: Localized };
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
