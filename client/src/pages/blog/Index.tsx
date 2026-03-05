import { useLanguage } from "@/context/LanguageContext";
import { Link } from "wouter";
import { ArrowLeft, Calendar } from "lucide-react";

export default function BlogIndex() {
  const { t } = useLanguage();

  const posts = [
    {
      id: "implant-cost-ramallah",
      title: "تكلفة زراعة الأسنان في رام الله: دليلك الشامل",
      excerpt: "تعرف على العوامل التي تؤثر على تكلفة زراعة الأسنان ولماذا تعتبر استثماراً طويل الأمد في صحتك.",
      date: "2024-05-15",
      img: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=400&fit=crop"
    },
    {
      id: "hollywood-smile",
      title: "ابتسامة هوليود: كل ما تحتاج معرفته عن قشور الفينير",
      excerpt: "كيف تحصل على الابتسامة المثالية التي طالما حلمت بها باستخدام قشور الفينير التجميلية الرقيقة.",
      date: "2024-06-02",
      img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=400&fit=crop"
    }
  ];

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-5xl font-bold text-primary mb-6">{t.nav_blog}</h1>
        <p className="text-xl text-muted-foreground">مقالات ونصائح طبية للحفاظ على صحة وجمال أسنانك.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {posts.map((post) => (
          <Link key={post.id} href={`/blog/${post.id}`}>
            <div className="bg-white rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-border group h-full flex flex-col">
              <div className="h-64 overflow-hidden relative">
                <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 start-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary flex items-center gap-2">
                  <Calendar className="w-3 h-3" /> {post.date}
                </div>
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <h2 className="text-2xl font-bold text-primary mb-4 group-hover:text-accent transition-colors">{post.title}</h2>
                <p className="text-muted-foreground mb-6 flex-grow">{post.excerpt}</p>
                <div className="text-accent font-bold flex items-center gap-2">
                  {t.learn_more} <ArrowLeft className="w-4 h-4 rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
