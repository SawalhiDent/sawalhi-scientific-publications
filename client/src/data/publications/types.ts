export type BookCategory = 'implantology' | 'orthodontics' | 'esthetic-dentistry';
export type BookStatus = 'published' | 'draft' | 'coming-soon';

export interface TocEntry {
  title: string;
  page?: number;
}

export interface Book {
  id: string;
  slug: string;
  titleAr: string;
  titleEn: string;
  subtitleAr?: string;
  subtitleEn?: string;
  shortDescriptionAr: string;
  fullDescriptionAr: string;
  coverImage: string;            // relative to /publications/covers/ or full URL
  pdfUrl: string;                // relative to /publications/pdfs/ or full URL
  pdfSizeMB?: number;
  previewImages?: string[];
  authorId: string;
  category: BookCategory;
  language: string;
  pageCount?: number;
  publicationDate?: string;      // ISO date string
  edition?: string;
  targetAudienceAr: string;
  learningObjectivesAr: string[];
  tableOfContents: TocEntry[];
  keywords: string[];
  relatedBookIds?: string[];
  status: BookStatus;
  updatedAt: string;             // ISO date string
}

export interface Author {
  id: string;
  nameAr: string;
  nameEn: string;
  titleAr: string;
  titleEn: string;
  bioAr: string;
  photo: string;
  specializationsAr: string[];
  clinicUrl?: string;
}
