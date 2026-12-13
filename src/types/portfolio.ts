export type GalleryCategory =
  | "all"
  | "mabims"
  | "event"
  | "deck"
  | "daily"
  | "rdkfm"
  | "personal";

export type MediaKind = "image" | "video";

export interface MediaAsset {
  src: string;
  thumb?: string;
  alt: string;
  caption: string;
  kind: MediaKind;
  ratioLabel?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "all">;
  categoryLabel: string;
  formatLabel: string;
  year: string;
  src: string;
  thumb?: string;
  alt: string;
  caption: string;
  kind: MediaKind;
  orientation: "landscape" | "portrait" | "square";
  featured?: boolean;
}

export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudyPillar {
  number: string;
  title: string;
  detail: string;
}

export interface CaseStudyQuote {
  text: string;
  source: string;
}

export interface CaseStudyCta {
  label: string;
  href: string;
  external?: boolean;
}

export interface CaseStudy {
  id: string;
  number: string;
  group: string;
  tabTitle: string;
  tabSub: string;
  eyebrow: string;
  title: string;
  summary: string;
  meta: {
    client: string;
    role: string;
    year: string;
    deliverables: string;
  };
  challenge: string;
  approach: string;
  outcome: string;
  protocolPoints: string[];
  pillars?: CaseStudyPillar[];
  quote?: CaseStudyQuote;
  youtubeEmbedId?: string;
  deckSlides?: MediaAsset[];
  galleryLayout: "comparison" | "scaling" | "grid";
  assets: MediaAsset[];
  metrics: CaseStudyMetric[];
  ctas?: CaseStudyCta[];
}

export type WritingPlatform = "all" | "Kompasiana" | "Kumparan";

export interface WritingItem {
  id: string;
  number: string;
  title: string;
  platform: Exclude<WritingPlatform, "all">;
  topic: string;
  url: string;
  excerpt: string;
  readAngle: string;
}
