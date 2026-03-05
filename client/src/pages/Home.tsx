import { useLanguage } from "@/context/LanguageContext";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Star, Shield, Clock, HeartHandshake } from "lucide-react";

export default function Home() {
  const { t, lang } = useLanguage();
  const isRtl = true; // Both AR and HE are RTL

  return (
    <div className="flex flex-col gap-24 pb-12">
      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-b from-primary/5 to-background">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-accent/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: isRtl ? 50 : -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent font-bold mb-6">
                <Star className="w-4 h-4 fill-accent" />
                <span>العيادة الأفضل تقييماً في رام الله</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-primary leading-[1.1] mb-6">
                {t.hero_title.split(' ').map((word, i, arr) => 
                  i === arr.length - 2 || i === arr.length - 1 ? <span key={i} className="text-accent">{word} </span> : <span key={i}>{word} </span>
                )}
              </h1>
              <p className="text-lg lg:text-xl text-muted-foreground mb-8 leading-relaxed">
                {t.hero_subtitle}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link 
                  href="/contact"
                  className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all flex items-center gap-2 text-lg"
                >
                  {t.hero_cta}
                  <ArrowLeft className="w-5 h-5 rtl:rotate-180" />
                </Link>
                <Link 
                  href="/services/implants"
                  className="bg-white text-primary border-2 border-border px-8 py-4 rounded-full font-bold hover:border-primary hover:bg-primary/5 transition-all text-lg"
                >
                  {t.nav_services}
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative lg:h-[600px] flex items-center justify-center"
            >
              {/* beautiful smiling patient / dental context */}
              <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-transparent rounded-[3rem] transform rotate-3" />
              <img 
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&h=1000&fit=crop" 
                alt="Happy Patient" 
                className="relative z-10 w-full h-full object-cover rounded-[3rem] shadow-2xl border-8 border-white"
              />
              
              {/* Floating Badge */}
              <div className="absolute -start-6 top-20 z-20 glass-panel p-4 rounded-2xl animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 text-green-600 p-2 rounded-full">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">+5000</p>
                    <p className="text-xs text-muted-foreground">مريض سعيد</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">{t.services_title}</h2>
          <p className="text-lg text-muted-foreground">{t.services_subtitle}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: t.srv_implants, desc: t.srv_implants_desc, icon: Shield, link: "/services/implants", color: "text-blue-500", bg: "bg-blue-50" },
            { title: t.srv_cosmetic, desc: t.srv_cosmetic_desc, icon: Star, link: "/services/cosmetic", color: "text-accent", bg: "bg-accent/10" },
            { title: t.srv_ortho, desc: t.srv_ortho_desc, icon: HeartHandshake, link: "/services/orthodontics", color: "text-purple-500", bg: "bg-purple-50" },
          ].map((srv, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              key={i}
              className="bg-white rounded-[2rem] p-8 shadow-lg shadow-black/5 border border-border/50 hover:shadow-xl hover:border-accent/30 transition-all group"
            >
              <div className={`w-16 h-16 ${srv.bg} ${srv.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <srv.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-3">{srv.title}</h3>
              <p className="text-muted-foreground mb-6 line-clamp-2">{srv.desc}</p>
              <Link href={srv.link} className="inline-flex items-center gap-2 text-accent font-bold group-hover:gap-3 transition-all">
                {t.learn_more} <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="bg-primary text-white py-24 rounded-[3rem] mx-4 sm:mx-6 lg:mx-8 px-4 sm:px-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://pixabay.com/get/ga74ae85b6dc20766db4da612eb881894ac210468ba189c7454dc4097169b9f291129ccd5737985d668a9efe0d538dad2fea1e7d3bce540e9c96202feacbcc668_1280.jpg')] bg-cover bg-center" />
        <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-12">{t.why_title}</h2>
            <div className="space-y-8">
              {[
                { title: t.why_1, desc: t.why_1_desc, icon: Star },
                { title: t.why_2, desc: t.why_2_desc, icon: Shield },
                { title: t.why_3, desc: t.why_3_desc, icon: Clock },
              ].map((item, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center shrink-0">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-white/70">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden lg:block relative h-[500px]">
            {/* dentist working on patient */}
            <img 
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=800&fit=crop" 
              alt="Dentist" 
              className="w-full h-full object-cover rounded-[2rem] shadow-2xl"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
