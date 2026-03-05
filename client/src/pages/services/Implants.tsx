import { useLanguage } from "@/context/LanguageContext";
import { Link } from "wouter";
import { CheckCircle2, ArrowLeft } from "lucide-react";

export default function Implants() {
  const { t } = useLanguage();

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
        <div>
          <div className="inline-block px-4 py-2 bg-accent/10 text-accent font-bold rounded-full mb-6 text-sm">
            {t.nav_services}
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-6">{t.srv_implants}</h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            تعتبر زراعة الأسنان الحل الأمثل والأكثر ديمومة لاستعاضة الأسنان المفقودة. نستخدم في عيادتنا أحدث غرسات التيتانيوم المتوافقة حيوياً مع الجسم، لتعيد لك وظيفة المضغ والمظهر الطبيعي بنسبة 100٪.
          </p>
          
          <h3 className="text-2xl font-bold mb-4">مميزات الزراعة لدينا:</h3>
          <ul className="space-y-4 mb-10">
            {["غرسات من أفضل الشركات العالمية", "عملية جراحية دقيقة بدون ألم", "نسبة نجاح تتجاوز 98٪", "استعادة المظهر الطبيعي والثقة بالنفس"].map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                <span className="font-semibold">{item}</span>
              </li>
            ))}
          </ul>

          <Link href="/contact" className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-primary/90 transition-all shadow-lg hover:-translate-y-1">
            {t.book_now} <ArrowLeft className="w-5 h-5 rtl:rotate-180" />
          </Link>
        </div>
        
        <div className="relative h-[400px] lg:h-[600px] rounded-[3rem] overflow-hidden shadow-2xl">
          {/* Dental implant macro shot */}
          <img 
            src="https://pixabay.com/get/gdb709542e51e6bcfc93a7d60a1f540018e2da9dadd906a0abbd1826d598d4867d1834ce8ac82ae78862fbe7006062a33070102892d8509d318d7a36b4d209919_1280.jpg" 
            alt="Dental Implants" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
        </div>
      </div>
    </div>
  );
}
