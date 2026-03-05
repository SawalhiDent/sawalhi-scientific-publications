import { useLanguage } from "@/context/LanguageContext";
import { Link } from "wouter";
import { CheckCircle2, ArrowLeft } from "lucide-react";

export default function Cosmetic() {
  const { t } = useLanguage();

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
        <div className="order-2 lg:order-1 relative h-[400px] lg:h-[600px] rounded-[3rem] overflow-hidden shadow-2xl">
          {/* Beautiful smile */}
          <img 
            src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&h=1000&fit=crop" 
            alt="Cosmetic Dentistry" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-accent/60 via-transparent to-transparent" />
        </div>

        <div className="order-1 lg:order-2">
          <div className="inline-block px-4 py-2 bg-accent/10 text-accent font-bold rounded-full mb-6 text-sm">
            {t.nav_services}
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-6">{t.srv_cosmetic}</h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            ابتسامتك هي سر جاذبيتك. نقدم لك حلول تجميل الأسنان المتقدمة مثل قشور الفينير (ابتسامة هوليود) وتبييض الأسنان بالليزر للحصول على أسنان ناصعة البياض وابتسامة لا تُنسى.
          </p>
          
          <h3 className="text-2xl font-bold mb-4">ماذا نقدم في تجميل الأسنان:</h3>
          <ul className="space-y-4 mb-10">
            {["ابتسامة هوليود (الفينير واللومينير)", "تبييض الأسنان الاحترافي بالليزر", "قص وتجميل اللثة", "الحشوات التجميلية المطابقة للون السن"].map((item, i) => (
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
      </div>
    </div>
  );
}
