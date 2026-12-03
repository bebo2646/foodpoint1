import React from "react";
import { Phone, MapPin, Clock, Instagram, Facebook } from "lucide-react";
import { whatsappGeneralUrl } from "../lib/whatsapp";

export const Footer = () => {
  return (
    <footer
      id="contact"
      data-testid="main-footer"
      className="relative z-10 mt-16 border-t border-white/5 bg-gradient-to-b from-transparent to-black/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid gap-10 md:grid-cols-4">
        {/* Brand */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-14 w-auto flex items-center justify-center">
              <img 
                src={`${import.meta.env.BASE_URL}logo.png`} 
                alt="logo" 
                className="h-full w-auto object-contain brightness-110 contrast-110"
              />
            </div>
            <div>
              <div className="brand-mark text-2xl text-white tracking-wider">
                FOOD POINT
              </div>
              <div className="text-xs text-zinc-400 font-bold">
                تيست ميحصلش في مكان تاني
              </div>
            </div>
          </div>
          <p className="text-zinc-400 text-sm leading-relaxed max-w-md mb-5">
            مطعم فوود بوينت – برجر، كريسبي، بيتزا، مناقيش، شاورما ووجبات طازجة
            تُحضّر لحظة الطلب. اطلب دلوقتي ويوصلك لباب البيت.
          </p>
          <div className="flex gap-2">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="social-ig"
              className="w-10 h-10 rounded-xl glass grid place-items-center hover:bg-red-500/20 transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="social-fb"
              className="w-10 h-10 rounded-xl glass grid place-items-center hover:bg-red-500/20 transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
            <a
              href={whatsappGeneralUrl()}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="social-wa"
              className="w-10 h-10 rounded-xl grid place-items-center bg-[#25D366] hover:scale-105 transition-transform"
              aria-label="WhatsApp"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.875 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-black mb-4">تواصل معنا</h4>
          <ul className="space-y-3 text-sm text-zinc-300">
            <li className="flex gap-2.5">
              <MapPin size={16} className="text-red-400 shrink-0 mt-0.5" />
              <span>
                6 أكتوبر – دجلة بالمز – الأربع مولات
                <br />
                مول 8 – محل 12
              </span>
            </li>
            <li>
              <a
                href="tel:+201001549749"
                data-testid="footer-phone-1"
                className="flex items-center gap-2.5 hover:text-red-400 transition-colors"
              >
                <Phone size={16} className="text-red-400" />
                <span dir="ltr">+20 100 154 9749</span>
              </a>
            </li>
            <li>
              <a
                href="tel:+201065266266"
                data-testid="footer-phone-2"
                className="flex items-center gap-2.5 hover:text-red-400 transition-colors"
              >
                <Phone size={16} className="text-red-400" />
                <span dir="ltr">+20 106 526 6266</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="text-white font-black mb-4">مواعيد العمل</h4>
          <ul className="space-y-2 text-sm text-zinc-300">
            <li className="flex items-center gap-2">
              <Clock size={16} className="text-red-400" />
              <span>يومياً من 12 ظهراً — 3 صباحاً</span>
            </li>
            <li className="text-zinc-500 text-xs leading-relaxed mt-3">
              التوصيل متاح طوال ساعات العمل. اطلب عبر واتساب لتأكيد أسرع.
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 py-5 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} Food Point. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
};

export default Footer;
