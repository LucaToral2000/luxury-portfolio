import type { StaticImageData } from "next/image";

export type NavLink = { label: string; href: string };

export type WorkItem = {
  id: string;
  title: string;
  subtitle: string;
  image: StaticImageData;
  imageAlt: string;
  detail: StaticImageData;
  detailAlt: string;
};

export type WorkGroup = { title: string; items: WorkItem[] };

export type Service = {
  number: string;
  title: string;
  text: string;
  image: StaticImageData;
  imageAlt: string;
};

export type ContactLink = {
  label: string;
  value: string;
  href: string;
  external?: boolean;
};

export type ArchiveItem = {
  id: string;
  brand: string;
  title: string;
  description: string;
  alt: string;
  image: StaticImageData;
};

export type Dictionary = {
  site: {
    name: string;
    url: string;
    title: string;
    description: string;
    shortDescription: string;
    locale: string;
    email: string;
    location: string;
    social: { linkedin: string; upwork: string; instagram?: string };
  };
  nav: { links: NavLink[]; cta: NavLink; menuOpen: string; menuClose: string; home: string };
  hero: {
    eyebrow: string;
    firstName: string;
    lastName: string;
    lead: string;
    current: string;
    primaryCta: NavLink;
    secondaryCta: NavLink;
    imageAlt: string;
  };
  works: {
    eyebrow: string;
    title: string;
    groups: WorkGroup[];
    touchHintShow: string;
    touchHintHide: string;
  };
  archiveTeaser: {
    number: string;
    titleTop: string;
    titleBottom: string;
    text: string;
    note: string;
    cta: string;
  };
  services: {
    eyebrow: string;
    title: string;
    text: string;
    availability: string;
    items: Service[];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    portraitAlt: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    text: string;
    cta: string;
    ctaSubject: string;
    copy: string;
    copied: string;
    links: ContactLink[];
    locationLabel: string;
  };
  footer: { rights: string; backToTop: string; cookies: string };
  consent: { text: string; accept: string; decline: string };
  archive: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    intro: string;
    all: string;
    close: string;
    previous: string;
    next: string;
    open: string;
    items: ArchiveItem[];
  };
};
