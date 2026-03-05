import { Link } from "wouter";
import { ArrowRight, Calendar } from "lucide-react";

export default function Post2() {
  return (
    <div className="pt-32 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <Link href="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 font-bold transition-colors">
        <ArrowRight className="w-4 h-4 rtl:rotate-180" /> العودة للمدونة
      </Link>
      
      <div className="rounded-[3rem] overflow-hidden h-[400px] mb-12 shadow-2xl relative">
        <img 
          src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1200&h=600&fit=crop" 
          alt="Hollywood Smile" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex items-center gap-4 mb-6 text-sm text-muted-foreground font-bold">
        <div className="flex items-center gap-2 bg-primary/5 px-3 py-1.5 rounded-full">
          <Calendar className="w-4 h-4 text-accent" /> 02 يونيو 2024
        </div>
      </div>

      <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-8 leading-tight">ابتسامة هوليود: كل ما تحتاج معرفته عن قشور الفينير</h1>
      
      <div className="prose prose-lg max-w-none text-muted-foreground">
        <p>الابتسامة الجميلة هي مفتاح القلوب، واليوم مع تقنيات تجميل الأسنان المتقدمة، أصبح الحصول على "ابتسامة هوليود" أمراً متاحاً للجميع عبر استخدام قشور الفينير الخزفية الرقيقة جداً.</p>
        
        <h3 className="text-2xl font-bold text-primary mt-10 mb-4">ما هو الفينير؟</h3>
        <p>الفينير عبارة عن قشور رقيقة جداً مصنوعة من مادة البورسلين أو الايماكس (E-max)، يتم لصقها على السطح الأمامي للأسنان لتحسين مظهرها ولونها وشكلها وحجمها.</p>

        <h3 className="text-2xl font-bold text-primary mt-10 mb-4">متى نلجأ لابتسامة هوليود (الفينير)؟</h3>
        <ul className="list-disc ps-6 space-y-2">
          <li>تصبغات الأسنان الشديدة التي لا تستجيب للتبييض العادي.</li>
          <li>وجود فراغات (فلجات) بين الأسنان الأمامية.</li>
          <li>الأسنان المكسورة أو المتآكلة جزئياً.</li>
          <li>تعديل شكل أو حجم الأسنان لتتناسب مع ملامح الوجه.</li>
        </ul>

        <h3 className="text-2xl font-bold text-primary mt-10 mb-4">خطوات العلاج</h3>
        <p>عادة ما يتم الانتهاء من ابتسامة هوليود في 2-3 جلسات فقط. تبدأ الجلسة الأولى بالتشخيص وأخذ الطبعات (المقاسات)، ثم يتم تجهيز السطح الخارجي للأسنان ببرد طبقة رقيقة جداً (وأحياناً بدون برد في حالة اللومينير)، وفي الجلسة الأخيرة يتم لصق القشور بشكل دائم.</p>
      </div>
    </div>
  );
}
