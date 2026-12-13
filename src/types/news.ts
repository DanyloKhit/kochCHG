export type ArticleCategory =
  | 'Розслідування'
  | 'Інтернет'
  | 'Місто'
  | 'Коментарі';

export type TimelineVerification = 'confirmed' | 'witness';

export interface ArticleImage {
  src: string;
  alt: string;
  caption: string;
  figureCode: string;
}

export interface TimelineEvent {
  id: string;
  time: string;
  dayLabel: string;
  title: string;
  detail: string;
  verification: TimelineVerification;
}

export interface DossierEntry {
  label: string;
  value: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  pullQuote?: string;
  image?: ArticleImage;
}

export interface NewsArticle {
  id: string;
  slug: string;
  tier: 'lead' | 'secondary' | 'chronicle';
  category: ArticleCategory;
  caseNumber?: string;
  headline: string;
  deck: string;
  author: string;
  authorRole: string;
  publishedAt: string;
  publishedTime?: string;
  readMinutes: number;
  heroImage?: ArticleImage;
  leadParagraph: string;
  sections: ArticleSection[];
  dossier?: DossierEntry[];
  timeline?: TimelineEvent[];
  marginNotes?: Array<{
    anchorTitle: string;
    note: string;
  }>;
}

export interface ReaderComment {
  id: string;
  articleId: string;
  author: string;
  body: string;
  createdAt: string;
}

export interface NewsroomTip {
  id: string;
  category: string;
  subject: string;
  details: string;
  contact?: string;
  submittedAt: string;
}
