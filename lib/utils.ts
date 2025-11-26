import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type HeroContent = {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  highlight?: string;
};

export type ServiceItem = {
  title: string;
  description: string;
  icon?: string;
  linkLabel?: string;
  linkHref?: string;
};

export type Testimonial = {
  quote: string;
  author: string;
  role?: string;
};

export type FeatureBlock = {
  eyebrow?: string;
  title: string;
  description: string;
  bulletPoints?: string[];
};

export type PageData = {
  hero: HeroContent;
  services: ServiceItem[];
  testimonials: Testimonial[];
  features: FeatureBlock[];
  contact: {
    title: string;
    description: string;
    email: string;
    phone?: string;
    actionLabel?: string;
  };
  seo?: {
    title?: string;
    description?: string;
  };
};
