import type { Author } from "./types";

export const DR_SAWALHI: Author = {
  id: "mohamed-sawalhi",
  nameAr: "د. محمد صوالحي",
  nameEn: "Dr. Mohamed Sawalhi",
  titleAr: "طبيب أسنان مختص",
  titleEn: "Dental Specialist",
  // ملاحظة للمطوّر: أضف نبذة مهنية أكثر تفصيلاً هنا (مؤهلات، تدريب، خبرة أكاديمية).
  // النص الحالي معلومات مؤكدة فقط — لا نصوص placeholder للمستخدم.
  bioAr:
    "طبيب أسنان مختص بخبرة تمتد لسنوات في مجالات زراعة الأسنان والتجميل والتقويم. " +
    "يُقدّم الدكتور محمد صوالحي عيادته في رام الله خدمات أسنان متكاملة بأحدث الأجهزة الرقمية. " +
    "وانطلاقًا من اهتمامه بالتعليم الطبي المستمر، يُصدر مؤلفات علمية مجانية لدعم أطباء وطلاب طب الأسنان.",
  photo: "", // ضع رابط الصورة الشخصية هنا
  specializationsAr: [
    "زراعة الأسنان (Implantology)",
    "تجميل الأسنان (Esthetic Dentistry)",
    "تقويم الأسنان (Orthodontics)",
  ],
  clinicUrl: "/",
};

export const AUTHORS: Record<string, Author> = {
  "mohamed-sawalhi": DR_SAWALHI,
};
