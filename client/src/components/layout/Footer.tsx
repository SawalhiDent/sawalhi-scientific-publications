import { useLanguage } from "@/context/LanguageContext";
import { Link } from "wouter";
import { Phone, MapPin, Mail, Instagram, Facebook } from "lucide-react";
import logoImg from "@assets/pp_1772668661989.png";

export function Footer() {
  const { t } = useLanguage();
  
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8 rounded-t-[3rem] mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          <div className="space-y-4">
            <div className="flex items-center gap-3 bg-white/10 p-3 rounded-2xl w-fit">
              <div className="w-10 h-10 bg-white rounded-lg p-1">
                <img src={logoImg} alt="Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="font-bold text-lg leading-none">د. محمد صوالحي</h3>
                <p className="text-accent text-xs">DENTAL CLINIC</p>
              </div>
            </div>
            <p className="text-primary-foreground/70 leading-relaxed max-w-xs mt-4">
              {t.footer_desc}
            </p>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6 text-white">{t.nav_services}</h4>
            <ul className="space-y-3 text-primary-foreground/80">
              <li><Link href="/services/implants" className="hover:text-accent transition-colors">{t.srv_implants}</Link></li>
              <li><Link href="/services/cosmetic" className="hover:text-accent transition-colors">{t.srv_cosmetic}</Link></li>
              <li><Link href="/services/orthodontics" className="hover:text-accent transition-colors">{t.srv_ortho}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6 text-white">{t.contact_title}</h4>
            <ul className="space-y-4 text-primary-foreground/80">
              <li className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-accent">
                  <MapPin className="w-5 h-5" />
                </div>
                <span>{t.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-accent">
                  <Phone className="w-5 h-5" />
                </div>
                <span dir="ltr">+970 59-000-0000</span>
              </li>
              <li className="flex gap-3 mt-6">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-accent transition-colors flex items-center justify-center">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-accent transition-colors flex items-center justify-center">
                  <Facebook className="w-5 h-5" />
                </a>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/50">
          <p>© {new Date().getFullYear()} Dr. Sawalhi Clinic. {t.all_rights}.</p>
        </div>
      </div>
    </footer>
  );
}
