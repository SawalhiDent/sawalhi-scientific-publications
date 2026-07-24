import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import {
  Download, BookOpen, User, Share2, ChevronLeft,
  FileText, Calendar, Globe, Users, CheckCircle, AlertCircle,
} from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { useLanguage } from "@/context/LanguageContext";
import { bookBySlug, BOOKS } from "@/data/publications/books";
import { AUTHORS } from "@/data/publications/author";
import { BookCard } from "./components/BookCard";
import { bookSchema, personSchema } from "@/lib/publicationSchema";

const CATEGORY_LABELS: Record<string, { ar: string; he: string }> = {
  implantology: { ar: "زراعة الأسنان", he: "השתלות שיניים" },
  orthodontics: { ar: "تقويم الأسنان", he: "יישור שיניים" },
  "esthetic-dentistry": { ar: "تجميل الأسنان", he: "אסתטיקת שיניים" },
};

export default function BookPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t, lang } = useLanguage();
  const book = bookBySlug(slug ?? "");
  const baseUrl = typeof window !== "undefined" ? window.location.origin : "";

  // Not found
  if (!book) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 pt-24">
        <AlertCircle className="w-16 h-16 text-muted-foreground" />
        <h1 className="text-2xl font-bold text-primary">{t.not_found_title}</h1>
        <p className="text-muted-foreground">{t.not_found_desc}</p>
        <Link href="/publications/books" className="text-accent hover:underline font-semibold">
          {t.pub_back_to_books}
        </Link>
      </div>
    );
  }

  // Draft — noindex state
  if (book.status === "draft" || book.status === "coming-soon") {
    return (
      <>
        <SEOHead
          title={`${book.titleAr} – ${lang === "ar" ? "قريبًا" : "בקרוב"}`}
          description={lang === "ar" ? "هذا الكتاب قيد الإعداد وسيُنشر قريبًا." : "ספר זה בהכנה ויפורסם בקרוב."}
          path={`/publications/books/${book.slug}`}
        />
        {/* noindex for drafts */}
        {typeof document !== "undefined" && (() => {
          let el = document.querySelector('meta[name="robots"]') as HTMLMetaElement;
          if (!el) { el = document.createElement("meta"); el.name = "robots"; document.head.appendChild(el); }
          el.content = "noindex,follow";
          return null;
        })()}
        <div className="min-h-screen flex flex-col items-center justify-center gap-6 pt-24">
          <BookOpen className="w-16 h-16 text-muted-foreground" />
          <h1 className="text-2xl font-bold text-primary">{book.titleAr}</h1>
          <p className="text-muted-foreground">{lang === "ar" ? "هذا الكتاب قيد الإعداد وسيُنشر قريبًا." : "ספר זה בהכנה ויפורסם בקרוב."}</p>
          <Link href="/publications/books" className="text-accent hover:underline font-semibold">
            {t.pub_back_to_books}
          </Link>
        </div>
      </>
    );
  }

  const author = AUTHORS[book.authorId];
  const catLabel = CATEGORY_LABELS[book.category]?.[lang] ?? book.category;
  const pageUrl = `${baseUrl}/publications/books/${book.slug}`;

  // Related books
  const related = (book.relatedBookIds ?? [])
    .map((id) => BOOKS.find((b) => b.id === id && b.status === "published"))
    .filter(Boolean) as typeof BOOKS;

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: book.titleAr, url: pageUrl });
    } else {
      await navigator.clipboard.writeText(pageUrl);
    }
  };

  const schemaData = [
    bookSchema(book, author, pageUrl),
    ...(author ? [personSchema(author, `${baseUrl}/publications/author/mohamed-sawalhi`)] : []),
  ];

  return (
    <>
      <SEOHead
        title={`${book.titleAr} – ${lang === "ar" ? "تحميل مجاني | د. محمد صوالحي" : "הורדה חינם | ד״ר מוחמד סוואלחי"}`}
        description={book.shortDescriptionAr}
        path={`/publications/books/${book.slug}`}
        type="book"
      />
      <JsonLd data={schemaData} />

      {/* Breadcrumbs + hero */}
      <section className="bg-gradient-to-b from-primary/5 to-white pt-28 pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <Breadcrumbs
            items={[
              { label: t.breadcrumb_home, href: "/" },
              { label: t.pub_breadcrumb, href: "/publications" },
              { label: t.pub_books_breadcrumb, href: "/publications/books" },
              { label: book.titleAr },
            ]}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            {/* Cover */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-1 flex justify-center"
            >
              <div className="w-full max-w-xs">
                <div
                  className="rounded-2xl overflow-hidden shadow-2xl border border-primary/10 bg-primary/5 flex items-center justify-center"
                  style={{ aspectRatio: "3/4" }}
                >
                  {book.coverImage ? (
                    <img
                      src={book.coverImage}
                      alt={`غلاف كتاب ${book.titleAr}`}
                      className="w-full h-full object-cover"
                      width={300}
                      height={400}
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-4 p-8 text-center">
                      <BookOpen className="w-20 h-20 text-primary/20" />
                      <p className="text-sm text-muted-foreground">{book.titleAr}</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-2"
            >
              <span className="inline-block bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full mb-4">
                {catLabel}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-primary leading-tight mb-2">
                {book.titleAr}
              </h1>
              {book.subtitleAr && (
                <p className="text-lg text-muted-foreground mb-4">{book.subtitleAr}</p>
              )}

              {/* Author */}
              {author && (
                <Link href="/publications/author/mohamed-sawalhi" className="inline-flex items-center gap-2 mb-6 group">
                  {author.photo ? (
                    <img src={author.photo} alt={author.nameAr} className="w-8 h-8 rounded-full object-cover" loading="lazy" />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="w-4 h-4 text-primary/40" />
                    </div>
                  )}
                  <span className="text-sm font-semibold text-primary group-hover:text-accent transition-colors">
                    {author.nameAr}
                  </span>
                </Link>
              )}

              <p className="text-muted-foreground leading-relaxed mb-6">{book.shortDescriptionAr}</p>

              {/* Quick meta */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                {book.pageCount && (
                  <div className="bg-white rounded-xl p-4 border border-primary/10 text-center">
                    <FileText className="w-5 h-5 text-accent mx-auto mb-1" />
                    <p className="text-lg font-bold text-primary">{book.pageCount}</p>
                    <p className="text-xs text-muted-foreground">{t.pub_pages}</p>
                  </div>
                )}
                {book.language && (
                  <div className="bg-white rounded-xl p-4 border border-primary/10 text-center">
                    <Globe className="w-5 h-5 text-accent mx-auto mb-1" />
                    <p className="text-sm font-bold text-primary">{book.language}</p>
                    <p className="text-xs text-muted-foreground">{t.pub_language}</p>
                  </div>
                )}
                {book.publicationDate && (
                  <div className="bg-white rounded-xl p-4 border border-primary/10 text-center">
                    <Calendar className="w-5 h-5 text-accent mx-auto mb-1" />
                    <p className="text-sm font-bold text-primary">
                      {new Date(book.publicationDate).getFullYear()}
                    </p>
                    <p className="text-xs text-muted-foreground">{t.pub_published}</p>
                  </div>
                )}
                {book.edition && (
                  <div className="bg-white rounded-xl p-4 border border-primary/10 text-center">
                    <BookOpen className="w-5 h-5 text-accent mx-auto mb-1" />
                    <p className="text-sm font-bold text-primary">{book.edition}</p>
                    <p className="text-xs text-muted-foreground">{t.pub_edition}</p>
                  </div>
                )}
              </div>

              {/* CTA buttons */}
              <div className="flex flex-wrap gap-3">
                {book.pdfUrl ? (
                  <a
                    href={book.pdfUrl}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-accent hover:bg-accent/90 text-white px-6 py-3 rounded-full font-bold shadow-lg shadow-accent/30 hover:-translate-y-0.5 transition-all flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    {t.pub_download_free}
                    {book.pdfSizeMB ? ` (${book.pdfSizeMB} MB)` : ""}
                  </a>
                ) : (
                  <button
                    disabled
                    className="bg-muted text-muted-foreground px-6 py-3 rounded-full font-bold cursor-not-allowed flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    {lang === "ar" ? "قريبًا" : "בקרוב"}
                  </button>
                )}
                <button
                  onClick={handleShare}
                  className="bg-primary/5 hover:bg-primary/10 text-primary px-5 py-3 rounded-full font-semibold transition-all flex items-center gap-2"
                >
                  <Share2 className="w-4 h-4" />
                  {t.pub_share}
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Full description */}
      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary mb-6">
            {lang === "ar" ? "نبذة تفصيلية" : "תיאור מפורט"}
          </h2>
          <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed">
            <p>{book.fullDescriptionAr}</p>
          </div>
        </div>
      </section>

      {/* Target audience */}
      <section className="py-10 bg-primary/3">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4">
            <Users className="w-6 h-6 text-accent shrink-0 mt-1" />
            <div>
              <h2 className="text-lg font-bold text-primary mb-2">{t.pub_target}</h2>
              <p className="text-muted-foreground">{book.targetAudienceAr}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Learning objectives */}
      {book.learningObjectivesAr.length > 0 && (
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-primary mb-6">{t.pub_learning}</h2>
            <ul className="space-y-3">
              {book.learningObjectivesAr.map((obj, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{obj}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Table of contents */}
      {book.tableOfContents.length > 0 && (
        <section className="py-12 bg-primary/3">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-primary mb-6">{t.pub_toc}</h2>
            <div className="divide-y divide-primary/10">
              {book.tableOfContents.map((entry, i) => (
                <div key={i} className="flex items-center justify-between py-3">
                  <span className="text-primary font-medium">{entry.title}</span>
                  {entry.page && (
                    <span className="text-sm text-muted-foreground">{lang === "ar" ? "ص" : "עמ׳"} {entry.page}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Preview images */}
      {book.previewImages && book.previewImages.length > 0 && (
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-primary mb-6">
              {lang === "ar" ? "معاينة من الكتاب" : "תצוגה מקדימה"}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {book.previewImages.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`${lang === "ar" ? "معاينة" : "תצוגה מקדימה"} ${i + 1} – ${book.titleAr}`}
                  loading="lazy"
                  className="rounded-xl border border-primary/10 w-full object-cover"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Author */}
      {author && (
        <section className="py-12 bg-primary/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-primary mb-6">{lang === "ar" ? "نبذة عن المؤلف" : "על המחבר"}</h2>
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              {author.photo ? (
                <img src={author.photo} alt={author.nameAr} className="w-24 h-24 rounded-full object-cover shrink-0 shadow-md" loading="lazy" />
              ) : (
                <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <User className="w-10 h-10 text-primary/30" />
                </div>
              )}
              <div>
                <p className="font-bold text-primary text-lg">{author.nameAr}</p>
                <p className="text-muted-foreground text-sm mb-3">{author.titleAr}</p>
                <p className="text-muted-foreground leading-relaxed text-sm">{author.bioAr}</p>
                <Link
                  href="/publications/author/mohamed-sawalhi"
                  className="inline-flex items-center gap-1 text-accent hover:underline font-semibold text-sm mt-3"
                >
                  {t.pub_author_page}
                  <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Related books */}
      {related.length > 0 && (
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-primary mb-8">{t.pub_related}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {related.map((rb, i) => (
                <BookCard key={rb.id} book={rb} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Legal note */}
      <section className="py-8 bg-primary/3">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-muted-foreground text-center leading-relaxed">{t.pub_legal_note}</p>
        </div>
      </section>

      {/* Back links */}
      <div className="bg-white py-8 border-t border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-4 justify-between">
          <Link href="/publications/books" className="text-primary hover:text-accent font-semibold flex items-center gap-2 text-sm">
            <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
            {t.pub_back_to_books}
          </Link>
          <Link href="/" className="text-muted-foreground hover:text-accent text-sm">
            {lang === "ar" ? "العودة إلى موقع العيادة" : "חזרה לאתר המרפאה"}
          </Link>
        </div>
      </div>
    </>
  );
}
