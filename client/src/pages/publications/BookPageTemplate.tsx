/**
 * BookPageTemplate.tsx
 * ─────────────────────────────────────────────────────────────────
 * القالب النهائي لصفحة الكتاب — بيانات Placeholder فقط.
 * بعد الموافقة، تُستبدل بيانات الـ PLACEHOLDER ببيانات الكتاب الحقيقية
 * وتُدمج هذه الصفحة مع BookPage.tsx.
 *
 * Route: /publications/template-preview  (للمعاينة فقط، يُحذف بعد الموافقة)
 * ─────────────────────────────────────────────────────────────────
 */

import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  Download, BookOpen, CheckCircle, Copy, Check,
  BookMarked, Calendar, Globe, Users, Tag, Clock,
  ChevronLeft, Share2, User, ArrowLeft,
  Facebook, Linkedin, Twitter, MessageCircle, Eye,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

// ─── Placeholder Data ─────────────────────────────────────────────
const P = {
  titleAr: "إتقان سجلات التشخيص في زراعة الأسنان",
  titleEn: "Diagnostic Records Mastery in Dental Implantology",
  subtitleAr: "المرجع الشامل للتخطيط الجراحي الرقمي المبني على الأدلة",
  shortDescriptionAr:
    "دليل عملي يأخذك خطوة بخطوة عبر منهجية التشخيص الشامل قبل زراعة الأسنان — من التاريخ المرضي وحتى تفسير صور CBCT وبناء خطة علاج متكاملة.",
  fullDescriptionAr: [
    "يتناول هذا الكتاب أحد أكثر المحاور أهميةً في زراعة الأسنان: التشخيص الدقيق والتوثيق المنهجي قبل الإجراء الجراحي. فالنجاح طويل الأمد للزراعة لا يبدأ في غرفة العمليات، بل يبدأ في اللحظة التي تُفتح فيها ملف المريض.",
    "يهدف الكتاب إلى سدّ فجوة حقيقية في المراجع العربية المتخصصة، إذ يقدّم منهجية موحّدة قابلة للتطبيق الفوري في العيادة، دون الحاجة إلى معدات متخصصة أو بروتوكولات معقّدة.",
    "ستخرج من هذا الكتاب بأدوات عملية: نماذج توثيق، قوائم مراجعة، وخوارزميات قرار تساعدك على اتخاذ قرارات علاجية واثقة ومبنية على الأدلة.",
  ],
  pageCount: 124,
  language: "الإنجليزية",
  category: "زراعة الأسنان",
  targetAudienceAr: "أطباء الأسنان المتخصصون في الزراعة وطلاب دراسات العليا",
  publicationDate: "يناير 2024",
  updatedAt: "يونيو 2024",
  edition: "الإصدار الأول",
  pdfUrl: "#",
  learningObjectivesAr: [
    "فهم منهجية التشخيص الشامل قبل الزراعة",
    "إتقان قراءة صور CBCT وتفسيرها سريرياً",
    "بناء خطة علاجية متكاملة قائمة على الأدلة",
    "تقييم الكثافة العظمية ومعاملها التشخيصي",
    "توثيق السجلات التشخيصية بطريقة احترافية",
    "استخدام النماذج الرقمية في التخطيط الجراحي",
  ],
  tableOfContents: [
    { chapter: 1, titleAr: "مقدمة في التشخيص الرقمي", pages: "1–12" },
    { chapter: 2, titleAr: "السجلات الأساسية والتكميلية", pages: "13–28" },
    { chapter: 3, titleAr: "صورة CBCT: معايير الطلب والتفسير", pages: "29–52" },
    { chapter: 4, titleAr: "تحليل الكثافة العظمية (Bone Mapping)", pages: "53–74" },
    { chapter: 5, titleAr: "خطة العلاج متعددة التخصصات", pages: "75–96" },
    { chapter: 6, titleAr: "التوثيق والملف التشخيصي الرقمي", pages: "97–112" },
    { chapter: 7, titleAr: "حالات سريرية تطبيقية", pages: "113–124" },
  ],
  relatedBooks: [
    { titleAr: "فلسفة تصميم الرفرف الجراحي", titleEn: "Flap Design Philosophy", slug: "#", category: "زراعة الأسنان" },
    { titleAr: "فلسفة الخياطة الجراحية", titleEn: "Suturing Philosophy", slug: "#", category: "زراعة الأسنان" },
  ],
  keywords: ["CBCT", "Implant Planning", "Bone Mapping", "Diagnostic Records", "Treatment Planning"],
};

const AUTHOR = {
  nameAr: "د. محمد صوالحي",
  nameEn: "Dr. Mohamed Sawalhi",
  titleAr: "طبيب أسنان مختص",
  bioAr:
    "طبيب أسنان مختص بخبرة تمتد لسنوات في مجالات زراعة الأسنان والتجميل والتقويم. يُقدّم عيادته في رام الله خدمات أسنان متكاملة بأحدث الأجهزة الرقمية.",
  photo: "",
  authorPage: "/publications/author/mohamed-sawalhi",
};

// ─── Sub-components ────────────────────────────────────────────────

/** بطاقة معلومة سريعة واحدة */
function InfoItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex flex-col items-center gap-1.5 text-center px-4 py-3 min-w-[100px]">
      <span className="text-accent text-xl">{icon}</span>
      <span className="text-xs text-muted-foreground font-medium">{label}</span>
      <span className="text-sm font-bold text-primary leading-tight">{value}</span>
    </div>
  );
}

/** زر مشاركة اجتماعية */
function ShareButton({
  icon, label, color, href,
}: {
  icon: React.ReactNode; label: string; color: string; href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold transition-opacity hover:opacity-90 ${color}`}
      aria-label={label}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </a>
  );
}

/** بطاقة كتاب مقترح */
function RelatedBookCard({ book }: { book: (typeof P.relatedBooks)[0] }) {
  return (
    <Link href={book.slug}>
      <div className="group flex gap-4 items-start p-4 rounded-2xl border border-primary/10 bg-white hover:border-accent/40 hover:shadow-md transition-all cursor-pointer">
        {/* Cover placeholder */}
        <div
          className="flex-shrink-0 w-16 rounded-lg bg-gradient-to-b from-primary/10 to-primary/5 border border-primary/10 flex items-center justify-center"
          style={{ aspectRatio: "3/4" }}
        >
          <BookOpen className="w-6 h-6 text-primary/30" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-accent font-semibold mb-1">{book.category}</p>
          <h4 className="font-bold text-primary text-sm leading-snug group-hover:text-accent transition-colors line-clamp-2">
            {book.titleAr}
          </h4>
          <p className="text-xs text-muted-foreground mt-0.5">{book.titleEn}</p>
          <span className="inline-flex items-center gap-1 mt-2 text-xs text-accent font-semibold">
            <BookOpen className="w-3 h-3" />
            قراءة مجانية
          </span>
        </div>
      </div>
    </Link>
  );
}

// ─── Main Template ─────────────────────────────────────────────────
export default function BookPageTemplate() {
  const { t, lang } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);
  const pageUrl = typeof window !== "undefined" ? window.location.href.replace("template-preview", "books/placeholder") : "";

  const handleCopy = async () => {
    await navigator.clipboard.writeText(pageUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareLinks = {
    whatsapp: `https://wa.me/?text=${encodeURIComponent(P.titleAr + " — " + pageUrl)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(P.titleAr)}&url=${encodeURIComponent(pageUrl)}`,
  };

  // ── Quick info items ──
  const infoItems = [
    { icon: <BookMarked className="w-5 h-5" />, label: t.pub_pages, value: `${P.pageCount} صفحة` },
    { icon: <Globe className="w-5 h-5" />, label: t.pub_language, value: P.language },
    { icon: <Tag className="w-5 h-5" />, label: t.pub_specialty, value: P.category },
    { icon: <Users className="w-5 h-5" />, label: t.pub_target, value: "متخصصون وطلاب" },
    { icon: <Calendar className="w-5 h-5" />, label: t.pub_published, value: P.publicationDate },
    { icon: <Clock className="w-5 h-5" />, label: t.pub_updated, value: P.updatedAt },
    { icon: <BookOpen className="w-5 h-5" />, label: t.pub_edition, value: P.edition },
    { icon: <span className="text-lg font-bold">🆓</span>, label: t.pub_free, value: lang === "ar" ? "مجاني تماماً" : "חינם לחלוטין" },
  ];

  return (
    <div className="min-h-screen bg-background" dir="rtl">

      {/* ══════════════════════════════════════════════════════
          HERO SECTION
      ══════════════════════════════════════════════════════ */}
      <section className="bg-gradient-to-b from-primary/8 via-primary/4 to-background pt-24 pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Breadcrumb */}
          <nav className="py-4 flex items-center gap-2 text-sm text-muted-foreground" aria-label="breadcrumb">
            <Link href="/" className="hover:text-accent transition-colors">{t.breadcrumb_home}</Link>
            <ChevronLeft className="w-3.5 h-3.5 text-muted-foreground/50" />
            <Link href="/publications" className="hover:text-accent transition-colors">{t.pub_breadcrumb}</Link>
            <ChevronLeft className="w-3.5 h-3.5 text-muted-foreground/50" />
            <Link href="/publications/books" className="hover:text-accent transition-colors">{t.pub_books_breadcrumb}</Link>
            <ChevronLeft className="w-3.5 h-3.5 text-muted-foreground/50" />
            <span className="text-primary font-medium truncate max-w-[200px]">{P.titleAr}</span>
          </nav>

          {/* Hero grid: cover (left) + info (right) */}
          <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-8 lg:gap-14 items-start py-8 pb-12">

            {/* Cover image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex justify-center lg:justify-start"
            >
              <div className="relative w-64 lg:w-full max-w-[280px]">
                {/* Shadow glow */}
                <div className="absolute -bottom-4 left-4 right-4 h-8 bg-primary/20 blur-xl rounded-full" />
                {/* Cover card */}
                <div
                  className="relative rounded-2xl overflow-hidden shadow-2xl border border-primary/15 bg-gradient-to-b from-primary/10 to-primary/5 flex flex-col items-center justify-center gap-4"
                  style={{ aspectRatio: "3/4" }}
                >
                  {/* Placeholder until real cover is uploaded */}
                  <BookOpen className="w-16 h-16 text-primary/25" />
                  <div className="text-center px-6">
                    <p className="text-primary/40 text-xs font-medium">صورة الغلاف</p>
                    <p className="text-primary/25 text-xs mt-1">Cover Image</p>
                  </div>
                  {/* Free ribbon */}
                  <div className="absolute top-4 start-4 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    مجاني
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Book info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col gap-5"
            >
              {/* Badges */}
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 bg-accent/10 text-accent border border-accent/20 text-xs font-bold px-3 py-1.5 rounded-full">
                  <BookOpen className="w-3.5 h-3.5" />
                  {t.pub_free_badge}
                </span>
                <span className="inline-flex items-center gap-1.5 bg-primary/8 text-primary border border-primary/15 text-xs font-semibold px-3 py-1.5 rounded-full">
                  {P.category}
                </span>
                <span className="inline-flex items-center gap-1.5 bg-primary/8 text-primary border border-primary/15 text-xs font-semibold px-3 py-1.5 rounded-full">
                  {P.edition}
                </span>
              </div>

              {/* Titles */}
              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-primary leading-tight">
                  {P.titleAr}
                </h1>
                <p className="text-lg text-muted-foreground mt-1 font-medium">{P.titleEn}</p>
                <p className="text-accent font-semibold mt-2">{P.subtitleAr}</p>
              </div>

              {/* Short description */}
              <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">
                {P.shortDescriptionAr}
              </p>

              {/* Author mini */}
              <Link href={AUTHOR.authorPage}>
                <div className="inline-flex items-center gap-3 group">
                  <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/15 flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-primary/40" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{t.pub_author_label}</p>
                    <p className="font-bold text-primary group-hover:text-accent transition-colors text-sm">
                      {AUTHOR.nameAr}
                    </p>
                  </div>
                  <ArrowLeft className="w-4 h-4 text-muted-foreground/50 group-hover:text-accent transition-colors" />
                </div>
              </Link>

              {/* CTA buttons */}
              <div className="flex flex-wrap gap-3">
                <a
                  href={P.pdfUrl}
                  className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-accent/25 transition-all hover:shadow-accent/40 hover:-translate-y-0.5"
                >
                  <BookOpen className="w-5 h-5" />
                  {t.pub_read_online}
                </a>
                <a
                  href={P.pdfUrl}
                  download
                  className="inline-flex items-center gap-2 bg-white hover:bg-primary/5 text-primary font-bold px-6 py-3 rounded-xl border border-primary/20 shadow-sm transition-all hover:-translate-y-0.5"
                >
                  <Download className="w-5 h-5" />
                  {t.pub_download_free}
                </a>
              </div>

              {/* Share mini strip */}
              <div className="flex items-center gap-3 pt-1">
                <span className="text-xs text-muted-foreground font-medium">{t.pub_share}:</span>
                <a href={shareLinks.whatsapp} target="_blank" rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-[#25D366]/10 hover:bg-[#25D366]/20 flex items-center justify-center transition-colors" aria-label="WhatsApp">
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                </a>
                <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-[#1877F2]/10 hover:bg-[#1877F2]/20 flex items-center justify-center transition-colors" aria-label="Facebook">
                  <Facebook className="w-4 h-4 text-[#1877F2]" />
                </a>
                <a href={shareLinks.linkedin} target="_blank" rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-[#0A66C2]/10 hover:bg-[#0A66C2]/20 flex items-center justify-center transition-colors" aria-label="LinkedIn">
                  <Linkedin className="w-4 h-4 text-[#0A66C2]" />
                </a>
                <a href={shareLinks.twitter} target="_blank" rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-primary/10 hover:bg-primary/15 flex items-center justify-center transition-colors" aria-label="X / Twitter">
                  <Twitter className="w-4 h-4 text-primary/60" />
                </a>
                <button onClick={handleCopy}
                  className="w-8 h-8 rounded-full bg-primary/8 hover:bg-primary/15 flex items-center justify-center transition-colors" aria-label={t.pub_copy_link}>
                  {copied ? <Check className="w-4 h-4 text-accent" /> : <Copy className="w-4 h-4 text-primary/50" />}
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          QUICK INFO STRIP
      ══════════════════════════════════════════════════════ */}
      <section className="bg-white border-y border-primary/8 sticky top-16 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto scrollbar-hide divide-x divide-x-reverse divide-primary/8 -mx-4 px-4 sm:mx-0 sm:px-0 sm:justify-center sm:flex-wrap">
            {infoItems.map((item, i) => (
              <InfoItem key={i} icon={item.icon} label={item.label} value={item.value} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          BODY: MAIN CONTENT + SIDEBAR
      ══════════════════════════════════════════════════════ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex gap-10 items-start">

          {/* ── MAIN COLUMN (grows, 2/3 on desktop) ─────── */}
          <main className="flex-1 min-w-0 flex flex-col gap-12">

            {/* ① Full Description */}
            <section>
              <h2 className="text-2xl font-bold text-primary mb-5 flex items-center gap-2">
                <span className="w-1 h-7 bg-accent rounded-full inline-block" />
                عن هذا الكتاب
              </h2>
              <div className="space-y-4">
                {P.fullDescriptionAr.map((para, i) => (
                  <p key={i} className="text-base text-muted-foreground leading-relaxed">{para}</p>
                ))}
              </div>
            </section>

            {/* ② What You'll Learn */}
            <section>
              <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">
                <span className="w-1 h-7 bg-accent rounded-full inline-block" />
                {t.pub_learning}
              </h2>
              <div className="bg-white rounded-2xl border border-primary/10 p-6 shadow-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {P.learningObjectivesAr.map((obj, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.07 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-primary font-medium leading-snug">{obj}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* ③ Table of Contents */}
            <section>
              <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">
                <span className="w-1 h-7 bg-accent rounded-full inline-block" />
                {t.pub_toc}
              </h2>
              <div className="bg-white rounded-2xl border border-primary/10 shadow-sm overflow-hidden">
                {/* Show first 4 always, toggle rest */}
                {P.tableOfContents.slice(0, tocOpen ? undefined : 4).map((ch, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-4 px-6 py-4 group hover:bg-accent/5 transition-colors ${
                      i < P.tableOfContents.length - 1 ? "border-b border-primary/6" : ""
                    }`}
                  >
                    {/* Chapter number */}
                    <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/8 group-hover:bg-accent/10 text-primary/60 group-hover:text-accent text-sm font-bold flex items-center justify-center transition-colors">
                      {ch.chapter}
                    </span>
                    {/* Title */}
                    <span className="flex-1 text-sm font-semibold text-primary">{ch.titleAr}</span>
                    {/* Pages */}
                    <span className="flex-shrink-0 text-xs text-muted-foreground font-mono bg-primary/5 px-2 py-0.5 rounded">
                      {ch.pages}
                    </span>
                  </div>
                ))}
                {/* Toggle button */}
                {P.tableOfContents.length > 4 && (
                  <button
                    onClick={() => setTocOpen(!tocOpen)}
                    className="w-full py-3 text-center text-sm text-accent font-semibold hover:bg-accent/5 transition-colors border-t border-primary/6"
                  >
                    {tocOpen
                      ? "عرض أقل ↑"
                      : `عرض جميع الفصول (${P.tableOfContents.length}) ↓`}
                  </button>
                )}
              </div>
            </section>

            {/* ④ Book Preview */}
            <section>
              <h2 className="text-2xl font-bold text-primary mb-2 flex items-center gap-2">
                <span className="w-1 h-7 bg-accent rounded-full inline-block" />
                {t.pub_preview}
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                {lang === "ar"
                  ? "صفحات مختارة تمثّل أبرز محتويات الكتاب"
                  : "Selected pages representing the book's highlights"}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {["الغلاف", "فكرة رئيسية", "Infographic", "خاتمة"].map((label, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="group relative rounded-xl overflow-hidden border border-primary/10 bg-primary/4 cursor-pointer hover:border-accent/40 hover:shadow-lg transition-all"
                    style={{ aspectRatio: "3/4" }}
                  >
                    {/* Placeholder content */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-3">
                      <Eye className="w-6 h-6 text-primary/20 group-hover:text-accent/40 transition-colors" />
                      <span className="text-xs text-primary/30 text-center font-medium">{label}</span>
                      <span className="text-xs text-primary/20 text-center">{t.pub_preview_pages} {i + 1}</span>
                    </div>
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors" />
                  </motion.div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-3 text-center">
                {lang === "ar"
                  ? "اضغط على أي صفحة لعرضها — الكتاب الكامل متاح عند التحميل."
                  : "Click any page to view — full book available on download."}
              </p>
            </section>

            {/* ⑤ About Author */}
            <section>
              <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">
                <span className="w-1 h-7 bg-accent rounded-full inline-block" />
                {t.pub_about_author}
              </h2>
              <div className="bg-white rounded-2xl border border-primary/10 shadow-sm p-6">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                  {/* Photo placeholder */}
                  <div className="flex-shrink-0 w-24 h-24 rounded-2xl bg-primary/8 border border-primary/12 flex items-center justify-center">
                    <User className="w-10 h-10 text-primary/25" />
                  </div>
                  <div className="flex-1 text-center sm:text-start">
                    <p className="text-xs text-accent font-semibold uppercase tracking-wide mb-1">{t.pub_author_label}</p>
                    <h3 className="text-xl font-extrabold text-primary">{AUTHOR.nameAr}</h3>
                    <p className="text-sm text-muted-foreground font-medium">{AUTHOR.nameEn}</p>
                    <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{AUTHOR.bioAr}</p>
                    <Link href={AUTHOR.authorPage}>
                      <button className="mt-4 inline-flex items-center gap-2 text-accent font-semibold text-sm hover:underline">
                        <BookMarked className="w-4 h-4" />
                        {t.pub_author_page}
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </section>

            {/* ⑥ Share Section */}
            <section>
              <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">
                <span className="w-1 h-7 bg-accent rounded-full inline-block" />
                {t.pub_share_book}
              </h2>
              <div className="bg-white rounded-2xl border border-primary/10 shadow-sm p-6">
                <p className="text-sm text-muted-foreground mb-5">
                  {lang === "ar"
                    ? "شارك هذا الكتاب مع زملائك الأطباء وطلاب طب الأسنان — المعرفة للجميع."
                    : "Share this book with your colleagues — knowledge is for everyone."}
                </p>
                <div className="flex flex-wrap gap-3">
                  <ShareButton icon={<MessageCircle className="w-4 h-4" />} label="WhatsApp" color="bg-[#25D366]" href={shareLinks.whatsapp} />
                  <ShareButton icon={<Facebook className="w-4 h-4" />} label="Facebook" color="bg-[#1877F2]" href={shareLinks.facebook} />
                  <ShareButton icon={<Linkedin className="w-4 h-4" />} label="LinkedIn" color="bg-[#0A66C2]" href={shareLinks.linkedin} />
                  <ShareButton icon={<Twitter className="w-4 h-4" />} label="X" color="bg-primary" href={shareLinks.twitter} />
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary/8 hover:bg-primary/12 text-primary text-sm font-semibold transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4 text-accent" /> : <Copy className="w-4 h-4" />}
                    {copied ? t.pub_link_copied : t.pub_copy_link}
                  </button>
                </div>
              </div>
            </section>

            {/* ⑦ Legal Note */}
            <p className="text-xs text-muted-foreground text-center border-t border-primary/8 pt-6">
              {t.pub_legal_note}
            </p>

            {/* ⑧ Continue Your Journey */}
            <section className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl border border-primary/10 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-primary mb-2">{t.pub_continue_journey}</h2>
              <p className="text-sm text-muted-foreground mb-6">
                {lang === "ar"
                  ? "استكمل مسيرتك التعليمية مع بقية إصدارات د. محمد صوالحي"
                  : "Continue your learning journey with Dr. Mohamed Sawalhi's publications"}
              </p>
              <div className="flex flex-col gap-4 mb-6">
                {P.relatedBooks.map((book, i) => (
                  <RelatedBookCard key={i} book={book} />
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/publications/books">
                  <button className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
                    <BookOpen className="w-4 h-4" />
                    {t.pub_all_books}
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                </Link>
                <span className="hidden sm:inline text-muted-foreground/30">·</span>
                <Link href={AUTHOR.authorPage}>
                  <button className="inline-flex items-center gap-2 text-sm font-semibold text-primary/70 hover:text-accent hover:underline transition-colors">
                    <User className="w-4 h-4" />
                    {t.pub_all_by_author}
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                </Link>
              </div>
            </section>

          </main>

          {/* ── STICKY SIDEBAR (desktop only) ──────────── */}
          <aside className="hidden lg:flex flex-col gap-5 w-72 flex-shrink-0 sticky top-24 self-start">

            {/* Cover card */}
            <div className="bg-white rounded-2xl border border-primary/10 shadow-sm p-5 flex flex-col items-center gap-4">
              <div
                className="w-full rounded-xl overflow-hidden bg-gradient-to-b from-primary/8 to-primary/4 border border-primary/10 flex items-center justify-center"
                style={{ aspectRatio: "3/4" }}
              >
                <BookOpen className="w-10 h-10 text-primary/20" />
              </div>
              {/* CTAs */}
              <a
                href={P.pdfUrl}
                className="w-full inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-white font-bold px-4 py-3 rounded-xl shadow-md shadow-accent/20 transition-all"
              >
                <BookOpen className="w-4 h-4" />
                {t.pub_read_online}
              </a>
              <a
                href={P.pdfUrl}
                download
                className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-primary/5 text-primary font-bold px-4 py-3 rounded-xl border border-primary/20 transition-all"
              >
                <Download className="w-4 h-4" />
                {t.pub_download_free}
              </a>
            </div>

            {/* Quick info compact */}
            <div className="bg-white rounded-2xl border border-primary/10 shadow-sm p-5">
              <h3 className="text-sm font-bold text-primary mb-4">معلومات الكتاب</h3>
              <div className="flex flex-col gap-3">
                {infoItems.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-accent w-5 flex-shrink-0">{item.icon}</span>
                    <span className="text-xs text-muted-foreground">{item.label}</span>
                    <span className="text-xs font-bold text-primary ms-auto text-end max-w-[110px] leading-tight">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Share compact */}
            <div className="bg-white rounded-2xl border border-primary/10 shadow-sm p-5">
              <h3 className="text-sm font-bold text-primary mb-4">{t.pub_share}</h3>
              <div className="grid grid-cols-5 gap-2">
                {[
                  { href: shareLinks.whatsapp, color: "bg-[#25D366]/10 hover:bg-[#25D366]/20", icon: <MessageCircle className="w-4 h-4 text-[#25D366]" />, label: "WhatsApp" },
                  { href: shareLinks.facebook, color: "bg-[#1877F2]/10 hover:bg-[#1877F2]/20", icon: <Facebook className="w-4 h-4 text-[#1877F2]" />, label: "Facebook" },
                  { href: shareLinks.linkedin, color: "bg-[#0A66C2]/10 hover:bg-[#0A66C2]/20", icon: <Linkedin className="w-4 h-4 text-[#0A66C2]" />, label: "LinkedIn" },
                  { href: shareLinks.twitter, color: "bg-primary/8 hover:bg-primary/15", icon: <Twitter className="w-4 h-4 text-primary/60" />, label: "X" },
                ].map(({ href, color, icon, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    className={`w-full aspect-square rounded-xl flex items-center justify-center transition-colors ${color}`} aria-label={label}>
                    {icon}
                  </a>
                ))}
                <button onClick={handleCopy}
                  className="w-full aspect-square rounded-xl bg-primary/8 hover:bg-primary/15 flex items-center justify-center transition-colors" aria-label={t.pub_copy_link}>
                  {copied ? <Check className="w-4 h-4 text-accent" /> : <Copy className="w-4 h-4 text-primary/50" />}
                </button>
              </div>
            </div>

            {/* Legal note */}
            <p className="text-xs text-muted-foreground text-center leading-relaxed px-1">
              {t.pub_legal_note}
            </p>
          </aside>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════
          MOBILE STICKY BOTTOM BAR
      ══════════════════════════════════════════════════════ */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-primary/10 shadow-2xl px-4 py-3 safe-bottom">
        <div className="flex gap-3 max-w-lg mx-auto">
          <a
            href={P.pdfUrl}
            className="flex-1 inline-flex items-center justify-center gap-2 bg-accent text-white font-bold px-4 py-3 rounded-xl shadow-md shadow-accent/20 text-sm"
          >
            <BookOpen className="w-4 h-4" />
            {t.pub_read_online}
          </a>
          <a
            href={P.pdfUrl}
            download
            className="flex-1 inline-flex items-center justify-center gap-2 bg-white text-primary font-bold px-4 py-3 rounded-xl border border-primary/20 text-sm"
          >
            <Download className="w-4 h-4" />
            {t.pub_download_free}
          </a>
        </div>
      </div>

      {/* Bottom padding to clear mobile sticky bar */}
      <div className="h-20 lg:h-0" />
    </div>
  );
}
