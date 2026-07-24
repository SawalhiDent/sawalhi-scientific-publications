import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Filter } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { useLanguage } from "@/context/LanguageContext";
import { publishedBooks } from "@/data/publications/books";
import type { BookCategory } from "@/data/publications/types";
import { BookCard } from "./components/BookCard";

type FilterCat = BookCategory | "all";

export default function BooksIndex() {
  const { t, lang } = useLanguage();
  const allBooks = publishedBooks();
  const [activeFilter, setActiveFilter] = useState<FilterCat>("all");

  const categories: { value: FilterCat; label: string }[] = [
    { value: "all", label: lang === "ar" ? "الكل" : "הכל" },
    { value: "implantology", label: t.pub_cat_implantology },
    { value: "orthodontics", label: t.pub_cat_orthodontics },
    { value: "esthetic-dentistry", label: t.pub_cat_esthetic },
  ];

  const filtered =
    activeFilter === "all"
      ? allBooks
      : allBooks.filter((b) => b.category === activeFilter);

  return (
    <>
      <SEOHead
        title={
          lang === "ar"
            ? "جميع الكتب – مؤلفات د. محمد صوالحي المجانية"
            : "כל הספרים – פרסומים חינמיים של ד״ר מוחמד סוואלחי"
        }
        description={
          lang === "ar"
            ? "تصفح جميع الكتب والمراجع العلمية المجانية في طب الأسنان من تأليف د. محمد صوالحي."
            : "עיין בכל הספרים והמקורות המדעיים החינמיים ברפואת שיניים מאת ד״ר מוחמד סוואלחי."
        }
        path="/publications/books"
      />

      {/* Header */}
      <section className="bg-gradient-to-b from-primary/5 to-white pt-32 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: t.breadcrumb_home, href: "/" },
              { label: t.pub_breadcrumb, href: "/publications" },
              { label: t.pub_books_breadcrumb },
            ]}
          />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="text-3xl md:text-4xl font-bold text-primary mb-3">
              {t.pub_all_books}
            </h1>
            <p className="text-muted-foreground">{t.pub_subtitle}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter */}
          {allBooks.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap mb-10">
              <Filter className="w-4 h-4 text-muted-foreground" />
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setActiveFilter(cat.value)}
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                    activeFilter === cat.value
                      ? "bg-accent text-white"
                      : "bg-primary/5 text-primary hover:bg-primary/10"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          )}

          {filtered.length === 0 ? (
            <EmptyBooks t={t} />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filtered.map((book, i) => (
                <BookCard key={book.id} book={book} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function EmptyBooks({ t }: { t: Record<string, string> }) {
  return (
    <div className="flex flex-col items-center py-24 text-center">
      <div className="w-24 h-24 rounded-full bg-primary/5 flex items-center justify-center mb-6">
        <BookOpen className="w-12 h-12 text-primary/20" />
      </div>
      <h2 className="text-xl font-bold text-primary mb-3">{t.pub_coming_soon}</h2>
      <p className="text-muted-foreground max-w-sm">{t.pub_coming_soon_desc}</p>
    </div>
  );
}
