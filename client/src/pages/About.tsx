import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import { Award, BookOpen, HeartPulse } from "lucide-react";

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <h1 className="text-5xl font-bold text-primary mb-6">{t.nav_about}</h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          عيادة د. محمد صوالحي هي وجهتك الأولى في رام الله للحصول على رعاية أسنان متكاملة ومتقدمة في بيئة مريحة وآمنة.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          {/* dentist portrait */}
          <div className="absolute inset-0 bg-accent rounded-[3rem] transform -rotate-3 scale-105 opacity-20" />
          <img 
            src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&h=1000&fit=crop" 
            alt="Dr. Sawalhi" 
            className="relative z-10 rounded-[3rem] w-full shadow-2xl"
          />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-8"
        >
          <h2 className="text-3xl font-bold text-primary">د. محمد صوالحي</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            طبيب أسنان مختص بخبرة تمتد لسنوات في مجالات زراعة وتجميل الأسنان. يلتزم الدكتور محمد بتقديم خطط علاجية مبنية على الأدلة العلمية الحديثة، مع التركيز على راحة المريض والوصول إلى أفضل النتائج التجميلية والوظيفية.
          </p>
          
          <div className="grid sm:grid-cols-2 gap-6 pt-6">
            <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
              <Award className="w-8 h-8 text-accent mb-4" />
              <h3 className="font-bold text-lg mb-2">شهادات معتمدة</h3>
              <p className="text-sm text-muted-foreground">حاصل على بورد وتدريب متقدم في زراعة الأسنان.</p>
            </div>
            <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
              <HeartPulse className="w-8 h-8 text-accent mb-4" />
              <h3 className="font-bold text-lg mb-2">رعاية فائقة</h3>
              <p className="text-sm text-muted-foreground">نستخدم تقنيات التخدير الحديثة لضمان علاج بدون ألم.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
