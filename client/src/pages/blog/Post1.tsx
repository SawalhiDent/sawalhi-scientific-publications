import { Link } from "wouter";
import { ArrowRight, Calendar } from "lucide-react";

export default function Post1() {
  return (
    <div className="pt-32 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <Link href="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 font-bold transition-colors">
        <ArrowRight className="w-4 h-4 rtl:rotate-180" /> العودة للمدونة
      </Link>
      
      <div className="rounded-[3rem] overflow-hidden h-[400px] mb-12 shadow-2xl relative">
        <img 
          src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1200&h=600&fit=crop" 
          alt="Dental Implants" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex items-center gap-4 mb-6 text-sm text-muted-foreground font-bold">
        <div className="flex items-center gap-2 bg-primary/5 px-3 py-1.5 rounded-full">
          <Calendar className="w-4 h-4 text-accent" /> 15 مايو 2024
        </div>
      </div>

      <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-8 leading-tight">تكلفة زراعة الأسنان في رام الله: دليلك الشامل</h1>
      
      <div className="prose prose-lg max-w-none text-muted-foreground">
        <p>زراعة الأسنان أصبحت اليوم من أهم التطورات في عالم طب الأسنان، فهي تقدم حلاً دائماً وثابتاً للأسنان المفقودة، ما يعيد للمريض القدرة على المضغ بشكل طبيعي ويحسن من مظهره وثقته بنفسه.</p>
        
        <h3 className="text-2xl font-bold text-primary mt-10 mb-4">ما هي العوامل التي تؤثر على تكلفة الزراعة؟</h3>
        <ul className="list-disc ps-6 space-y-2">
          <li><strong>نوع الغرسة والشركة المصنعة:</strong> الغرسات السويسرية والألمانية والأمريكية تعتبر الأعلى جودة وبالتالي أعلى سعراً.</li>
          <li><strong>حالة عظم الفك:</strong> إذا كان هناك حاجة لزراعة عظم قبل وضع الغرسة، فإن ذلك يضيف إلى التكلفة الإجمالية.</li>
          <li><strong>نوع التركيبة النهائية (التاج):</strong> تيجان الزيركون والبورسلين تختلف في أسعارها وجماليتها.</li>
          <li><strong>خبرة الطبيب المعالج:</strong> الطبيب المختص ذو الخبرة الطويلة يقدم نتائج أكثر أماناً وضماناً.</li>
        </ul>

        <h3 className="text-2xl font-bold text-primary mt-10 mb-4">لماذا الزراعة استثمار ناجح؟</h3>
        <p>على الرغم من أن تكلفة زراعة الأسنان قد تبدو أعلى من البدائل الأخرى (مثل الأطقم المتحركة أو الجسور)، إلا أنها تدوم مدى الحياة إذا تم الاعتناء بها بشكل صحيح. كما أنها لا تتطلب برد أو نحت الأسنان المجاورة السليمة.</p>

        <div className="bg-accent/10 border-s-4 border-accent p-6 rounded-r-xl mt-10">
          <p className="m-0 font-bold text-primary">في عيادة د. محمد صوالحي، نقدم خطط علاجية مرنة وأسعار تنافسية مع الحفاظ على أعلى معايير الجودة العالمية لضمان ابتسامة تدوم.</p>
        </div>
      </div>
    </div>
  );
}
