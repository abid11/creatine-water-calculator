export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  category: string;
  publishedDate: string;
  updatedDate: string;
  readingTime: string;
  summary: string;
  keyTakeaways: string[];
  sections: BlogSection[];
  relatedSlugs: string[];
}
