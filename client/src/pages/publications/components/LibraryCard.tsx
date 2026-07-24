import { Link } from "wouter";
import { BookOpen, Download, FileText } from "lucide-react";
import type { Book } from "@/data/publications/types";
import { useLanguage } from "@/context/LanguageContext";

export const CATEGORY_LABELS: Record<Book["category"], { ar: string; en: string }> = {
  implantology:       { ar: "زراعة الأسنان",  en: "Implantology" },
  orthodontics:       { ar: "تقويم الأسنان",  en: "Orthodontics" },
  "esthetic-dentistry": { ar: "تجميل الأسنان", en: "Esthetic Dentistry" },
};

/** بطاقة مكتبية أفقية — للمرحلة الأولى (عدد قليل من الكتب) */
export function LibraryCard({ book }: { book: Book }) {
  const { t } = useLanguage();
  const catLabel = CATEGORY_LABELS[book.category].ar;

  return (
    <div className="group bg-white border border-slate-200 rounded-xl hover:border-primary/25 hover:shadow-md transition-all duration-200 overflow-hidden">
      <div className="flex">
        {/* Cover */}
        <Link
          href={`/publications/books/${book.slug}`}
          className="shrink-0 w-28 sm:w-36 bg-primary/5"
          aria-label={book.titleAr}
        >
          {book.coverImage ? (
            <img
              src={book.coverImage}
              alt={book.titleAr}
              loading="lazy"
              className="w-full h-full object-cover group-hover:opacity-95 transition-opacity"
              style={{ minHeight: 140 }}
              width={144}
              height={192}
            />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center"
              style={{ minHeight: 140 }}
            >
              <BookOpen className="w-10 h-10 text-primary/20" />
            </div>
          )}
        </Link>

        {/* Content */}
        <div className="flex flex-col flex-1 p-4 sm:p-5 min-w-0">
          {/* Category + series */}
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="text-xs font-semibold text-accent tracking-wide uppercase">
              {catLabel}
            </span>
            {book.seriesName && (
              <span className="text-xs text-muted-foreground">
                · {book.seriesName}
              </span>
            )}
          </div>

          {/* Title */}
          <Link href={`/publications/books/${book.slug}`}>
            <h3 className="font-bold text-primary text-base sm:text-lg leading-snug mb-1 group-hover:text-accent transition-colors line-clamp-2">
              {book.titleAr}
            </h3>
          </Link>

          {/* Subtitle */}
          {book.subtitleAr && (
            <p className="text-xs sm:text-sm text-muted-foreground mb-2 line-clamp-1">
              {book.subtitleAr}
            </p>
          )}

          {/* Short desc */}
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 flex-1">
            {book.shortDescriptionAr}
          </p>

          {/* Meta row */}
          <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground flex-wrap">
            {book.pageCount && (
              <span className="flex items-center gap-1">
                <FileText className="w-3 h-3 shrink-0" />
                {book.pageCount} {t.pub_pages}
              </span>
            )}
            {book.language && <span>{book.language}</span>}
            <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-xs font-semibold px-2 py-0.5 rounded-full">
              {t.pub_free_label ?? "إصدار مجاني"}
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 mt-3">
            <Link
              href={`/publications/books/${book.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-primary hover:bg-primary/90 px-3 py-1.5 rounded-lg transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              {t.pub_read ?? "قراءة"}
            </Link>
            {book.pdfUrl && (
              <a
                href={book.pdfUrl}
                download
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary border border-slate-200 hover:border-primary/30 px-3 py-1.5 rounded-lg transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                {book.pdfSizeMB ? `PDF (${book.pdfSizeMB} MB)` : "تحميل PDF"}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/** بطاقة مميزة أكبر — لقسم "آخر الإصدارات" في المرحلة الثانية */
export function FeaturedCard({ book }: { book: Book }) {
  const { t } = useLanguage();
  const catLabel = CATEGORY_LABELS[book.category].ar;

  return (
    <div className="group bg-white border border-slate-200 rounded-2xl hover:border-primary/25 hover:shadow-lg transition-all duration-200 overflow-hidden flex flex-col">
      {/* Cover */}
      <Link
        href={`/publications/books/${book.slug}`}
        className="block bg-primary/5 overflow-hidden"
        style={{ aspectRatio: "16/9", maxHeight: 200 }}
      >
        {book.coverImage ? (
          <img
            src={book.coverImage}
            alt={book.titleAr}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <BookOpen className="w-16 h-16 text-primary/20" />
          </div>
        )}
      </Link>

      <div className="p-5 flex flex-col flex-1">
        <span className="text-xs font-semibold text-accent tracking-wide uppercase mb-2">
          {catLabel}
        </span>
        <Link href={`/publications/books/${book.slug}`}>
          <h3 className="font-bold text-primary text-lg leading-snug mb-1 group-hover:text-accent transition-colors line-clamp-2">
            {book.titleAr}
          </h3>
        </Link>
        {book.subtitleAr && (
          <p className="text-sm text-muted-foreground mb-3 line-clamp-1">{book.subtitleAr}</p>
        )}
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-1">
          {book.shortDescriptionAr}
        </p>
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            {book.pageCount && (
              <span className="flex items-center gap-1">
                <FileText className="w-3 h-3" />
                {book.pageCount} {t.pub_pages}
              </span>
            )}
          </div>
          <Link
            href={`/publications/books/${book.slug}`}
            className="text-xs font-semibold text-accent hover:underline"
          >
            {t.pub_read_more ?? "اقرأ الكتاب ←"}
          </Link>
        </div>
      </div>
    </div>
  );
}
