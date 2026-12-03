import React, { useState, useEffect } from "react";
import { MENU } from "../data/menu";
import MenuCard from "./MenuCard";
import PizzaCard from "./PizzaCard";

export const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const scrollToCat = (id) => {
    setActiveCategory(id);
    if (id === "all") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const navbarHeight = 90; // Precise navbar height
      const y = el.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      
      // If at top, set to all
      if (window.scrollY < 300) {
        setActiveCategory("all");
        return;
      }

      // Check which section is currently in view
      for (let i = MENU.length - 1; i >= 0; i--) {
        const cat = MENU[i];
        const el = document.getElementById(cat.id);
        if (el && scrollPosition >= el.offsetTop) {
          setActiveCategory(cat.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="menu" className="relative z-10 py-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="hero-title text-4xl sm:text-6xl text-white mb-4 transition-none">
            اختار من <span className="gradient-text">قائمتنا</span>
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto transition-none">
            جميع الوجبات تحضر طازجة عند الطلب. اطلب الآن ع
             واتساب.
          </p>
        </div>

        {/* Category Tabs (Glass Effect) */}
        <div className="category-bar relative mb-12 bg-white/5 backdrop-blur-[10px] border border-white/10 rounded-[999px] py-3 px-6 flex gap-2 overflow-x-auto no-scrollbar justify-start sm:justify-center transition-all shadow-2xl">
          <button
            onClick={() => scrollToCat("all")}
            className={`cat-tab ${activeCategory === "all" ? "active scale-105" : ""}`}
          >
            ✨ الكل
          </button>
          {MENU.map((c) => (
            <button
              key={c.id}
              onClick={() => scrollToCat(c.id)}
              className={`cat-tab ${activeCategory === c.id ? "active scale-105" : ""}`}
            >
              {c.icon} {c.titleAr}
            </button>
          ))}
        </div>

        {/* Category Sections */}
        <div className="space-y-24">
          {MENU.map((cat) => (
            <div key={cat.id} id={cat.id} className="scroll-mt-32 reveal">
              <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-5">
                <span className="text-4xl filter drop-shadow-md">{cat.icon}</span>
                <h3 className="hero-title text-3xl text-white transition-none">{cat.titleAr}</h3>
                <span className="text-xs mr-auto font-black px-3 py-1 bg-white/5 rounded-full border border-white/5 opacity-60 text-white">
                    {cat.items.length} صنف
                </span>
              </div>

              <div className="menu-grid">
                {cat.items.map((item) =>
                  cat.pizza && item.sizes ? (
                    <PizzaCard key={item.id} item={item} />
                  ) : (
                    <MenuCard key={item.id} item={item} />
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
