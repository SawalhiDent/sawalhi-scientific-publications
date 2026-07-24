import type { Book } from "./types";

/**
 * قائمة الكتب المنشورة.
 *
 * لإضافة كتاب جديد:
 * 1. انسخ نموذج الكتاب أدناه.
 * 2. عدّل جميع الحقول ببيانات الكتاب الحقيقية.
 * 3. ضع ملف PDF في مجلد: public/publications/pdfs/
 * 4. ضع صورة الغلاف في: public/publications/covers/
 * 5. غيّر status إلى 'published'.
 *
 * ملاحظة: الكتب ذات status 'draft' لا تظهر في القوائم ولا في Sitemap.
 */
export const BOOKS: Book[] = [
  // ======================================================
  // نموذج Placeholder — استبدله بالكتاب الأول الحقيقي
  // ======================================================
  {
    id: "book-placeholder-1",
    slug: "implant-diagnosis-treatment-planning",
    titleAr: "[عنوان الكتاب الأول]",
    titleEn: "Implant Diagnosis & Treatment Planning",
    subtitleAr: "[العنوان الفرعي اختياري]",
    shortDescriptionAr:
      "[وصف مختصر للكتاب — جملة أو جملتان تصفان محتوى الكتاب والفئة المستهدفة]",
    fullDescriptionAr:
      "[وصف تفصيلي للكتاب. يمكن أن يشمل عدة فقرات توضح أهمية الكتاب ومحتواه وكيف يفيد القارئ]",
    coverImage: "", // ضع رابط صورة الغلاف هنا: /publications/covers/book1-cover.jpg
    pdfUrl: "",     // ضع رابط ملف PDF هنا: /publications/pdfs/book1.pdf
    pdfSizeMB: undefined,
    previewImages: [],
    authorId: "mohamed-sawalhi",
    category: "implantology",
    language: "العربية",
    pageCount: undefined,
    publicationDate: undefined,
    edition: undefined,
    targetAudienceAr: "[الفئة المستهدفة: أطباء أسنان، طلاب...]",
    learningObjectivesAr: [
      "[ما سيتعلمه القارئ — النقطة الأولى]",
      "[النقطة الثانية]",
      "[النقطة الثالثة]",
    ],
    tableOfContents: [
      { title: "[الفصل الأول]", page: 1 },
      { title: "[الفصل الثاني]", page: undefined },
    ],
    keywords: ["زراعة أسنان", "طب أسنان", "Mohamed Sawalhi"],
    relatedBookIds: [],
    status: "draft", // غيّر إلى 'published' عند الجاهزية
    updatedAt: "2026-07-24",
  },
];

/** الكتب المنشورة فقط */
export const publishedBooks = (): Book[] =>
  BOOKS.filter((b) => b.status === "published");

/**
 * كتاب منشور بالـ slug — للواجهة العامة فقط.
 * الكتب ذات status 'draft' أو 'coming-soon' لا تُعاد، مما يجعل الصفحة تُظهر 404.
 */
export const publishedBookBySlug = (slug: string): Book | undefined =>
  BOOKS.find((b) => b.slug === slug && b.status === "published");

/**
 * bookBySlug — يعيد أي كتاب بصرف النظر عن حالته.
 * للاستخدام الداخلي فقط (أدوات الإدارة). لا تستخدمه في الواجهة العامة.
 * @internal
 */
export const bookBySlug = (slug: string): Book | undefined =>
  BOOKS.find((b) => b.slug === slug);

/** تصنيف الكتب حسب الفئة */
export const booksByCategory = (cat: Book["category"]): Book[] =>
  publishedBooks().filter((b) => b.category === cat);
