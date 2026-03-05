import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactMessageSchema, type InsertContactMessage } from "@shared/schema";
import { useSubmitContact } from "@/hooks/use-contact";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const submitMutation = useSubmitContact();

  const form = useForm<InsertContactMessage>({
    resolver: zodResolver(insertContactMessageSchema),
    defaultValues: { name: "", phone: "", message: "" }
  });

  const onSubmit = (data: InsertContactMessage) => {
    submitMutation.mutate(data, {
      onSuccess: () => {
        toast({
          title: t.form_success,
          description: t.form_success_desc,
          variant: "default",
        });
        form.reset();
      },
      onError: () => {
        toast({
          title: t.form_error,
          variant: "destructive",
        });
      }
    });
  };

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-5xl font-bold text-primary mb-6">{t.contact_title}</h1>
        <p className="text-xl text-muted-foreground">{t.contact_subtitle}</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-12">
        {/* Contact Info */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 space-y-6"
        >
          <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-black/5 border border-border">
            <h3 className="text-2xl font-bold mb-8">معلومات التواصل</h3>
            <ul className="space-y-6">
              <li className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/5 text-primary rounded-xl flex items-center justify-center">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-sm text-muted-foreground">العنوان</p>
                  <p className="font-semibold text-lg">{t.address}</p>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/5 text-primary rounded-xl flex items-center justify-center">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-sm text-muted-foreground">الهاتف</p>
                  <p className="font-semibold text-lg" dir="ltr">+970 59-000-0000</p>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/5 text-primary rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-sm text-muted-foreground">ساعات العمل</p>
                  <p className="font-semibold text-lg">السبت - الخميس: 9 ص - 6 م</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Map Placeholder */}
          <div className="bg-muted w-full h-64 rounded-[2rem] overflow-hidden relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108252.1264426543!2d35.25016147285157!3d31.896791200000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151ce5ca19bf08db%3A0xc331ec38ef4c2e64!2sRamallah!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s" 
              className="absolute inset-0 w-full h-full border-0" 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3 bg-white p-8 sm:p-12 rounded-[2rem] shadow-xl shadow-black/5 border border-border"
        >
          <h3 className="text-3xl font-bold mb-8 text-primary">أرسل رسالة</h3>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-primary mb-2">{t.form_name}</label>
              <input 
                {...form.register("name")}
                className="w-full px-5 py-4 rounded-xl bg-muted border-2 border-transparent focus:border-accent focus:bg-white focus:outline-none transition-all"
                placeholder="أدخل اسمك الكريم"
              />
              {form.formState.errors.name && <p className="text-destructive text-sm mt-1">{form.formState.errors.name.message}</p>}
            </div>
            
            <div>
              <label className="block text-sm font-bold text-primary mb-2">{t.form_phone}</label>
              <input 
                {...form.register("phone")}
                dir="ltr"
                className="w-full px-5 py-4 rounded-xl bg-muted border-2 border-transparent focus:border-accent focus:bg-white focus:outline-none transition-all text-end"
                placeholder="059-000-0000"
              />
              {form.formState.errors.phone && <p className="text-destructive text-sm mt-1">{form.formState.errors.phone.message}</p>}
            </div>
            
            <div>
              <label className="block text-sm font-bold text-primary mb-2">{t.form_msg}</label>
              <textarea 
                {...form.register("message")}
                rows={5}
                className="w-full px-5 py-4 rounded-xl bg-muted border-2 border-transparent focus:border-accent focus:bg-white focus:outline-none transition-all resize-none"
                placeholder="كيف يمكننا مساعدتك؟"
              />
              {form.formState.errors.message && <p className="text-destructive text-sm mt-1">{form.formState.errors.message.message}</p>}
            </div>

            <button 
              type="submit"
              disabled={submitMutation.isPending}
              className="w-full bg-accent hover:bg-accent/90 text-white font-bold text-lg py-4 rounded-xl shadow-lg shadow-accent/20 hover:shadow-accent/40 transition-all disabled:opacity-70"
            >
              {submitMutation.isPending ? t.form_sending : t.form_submit}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
