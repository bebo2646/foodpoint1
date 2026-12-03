import React from "react";
import { Flame, ShoppingBag, Star, MapPin } from "lucide-react";
import { whatsappGeneralUrl } from "../lib/whatsapp";
import { TOTAL_ITEMS } from "../data/menu";

export const Hero = () => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      data-testid="hero-section"
      className="relative min-h-screen flex items-center pt-28 pb-16 px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-10 items-center">
        {/* Text */}
        <div className="lg:col-span-7 relative z-10">
          <div className="reveal section-badge mb-6" style={{ animationDelay: "0.1s" }}>
            <Flame size={14} />
            <span>أفضل مطعم في 6 أكتوبر • مفتوح الآن</span>
          </div>

          <h1
            className="reveal hero-title text-5xl sm:text-6xl lg:text-7xl xl:text-8xl mb-6"
            style={{ animationDelay: "0.2s" }}
          >
            <span className="block text-white">تيست</span>
            <span className="block gradient-text glow-text">ميحصلش في مكان</span>
            <span className="block text-white">غير عندنا.</span>
          </h1>

          <p
            className="reveal text-lg sm:text-xl text-zinc-400 max-w-xl mb-8 leading-relaxed"
            style={{ animationDelay: "0.35s" }}
          >
            برجر لحم بلدي، فراخ كريسبي، بيتزا إيطالية، شاورما عربي، مناقيش
            ووجبات طازجة. اطلب دلوقتي ويوصلك أسرع ما تتخيل 🚀
          </p>

          <div
            className="reveal flex flex-wrap items-center gap-4 mb-12"
            style={{ animationDelay: "0.5s" }}
          >
            <button
              data-testid="hero-menu-cta"
              onClick={() => scrollTo("menu")}
              className="btn-order inline-flex items-center gap-3 text-lg px-10 h-[70px] !rounded-[24px] shadow-2xl shadow-orange-500/30 hover:shadow-orange-500/50"
            >
              <ShoppingBag size={22} /> شوف المنيو
            </button>
            <a
              href={whatsappGeneralUrl()}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-whatsapp-cta"
              className="btn-ghost inline-flex items-center gap-3 text-lg px-8 h-[70px] !rounded-[24px] border-white/10 hover:bg-white/5"
            >
              اطلب على واتساب
            </a>
          </div>

          {/* Stats */}
          <div
            className="reveal grid grid-cols-3 gap-3 max-w-lg"
            style={{ animationDelay: "0.7s" }}
          >
            {[
              { v: `${TOTAL_ITEMS}+`, l: "صنف" },
              { v: "30 د", l: "توصيل سريع" },
              { v: "4.9", l: "تقييم العملاء", star: true },
            ].map((s, i) => (
              <div
                key={i}
                className="glass rounded-2xl p-4 text-center"
                data-testid={`hero-stat-${i}`}
              >
                <div className="brand-mark text-2xl sm:text-3xl text-white flex items-center justify-center gap-1">
                  {s.v}
                  {s.star && <Star size={18} className="text-amber-400 fill-amber-400" />}
                </div>
                <div className="text-xs text-zinc-400 mt-1 font-semibold">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Visual */}
        <div className="lg:col-span-5 relative z-10">
          <div
            className="reveal relative"
            style={{ animationDelay: "0.3s" }}
          >
            {/* Floating decorative plates */}
            <div className="absolute -top-6 -right-4 w-28 h-28 rounded-full overflow-hidden glass shadow-2xl rotate-6 hidden sm:block">
              <img
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80"
                alt="burger"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-2 w-24 h-24 rounded-full overflow-hidden glass shadow-2xl -rotate-12 hidden sm:block">
              <img
                src="https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=400&q=80"
                alt="pizza"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="video-frame aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=85"
                alt="Food Point signature burger"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-black/90 via-black/60 to-transparent">
                <div className="flex items-center gap-2 text-xs text-zinc-300 mb-1">
                  <MapPin size={12} className="text-red-400" />
                  دجلة بالمز – الأربع مولات، 6 أكتوبر
                </div>
                <div className="brand-mark text-3xl text-white tracking-wide">
                  SIGNATURE BURGER
                </div>
              </div>

              {/* Price badge */}
              <div className="absolute top-4 right-4 glass-strong rounded-2xl px-3.5 py-2 text-center">
                <div className="text-[10px] text-zinc-400 font-bold">يبدأ من</div>
                <div className="brand-mark text-2xl text-white leading-none">
                  145<span className="text-sm text-red-400 mr-1">ج.م</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
