import React, { useEffect, useState } from "react";
import { Phone, Menu as MenuIcon, X } from "lucide-react";
import { MENU } from "../data/menu";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const navbarHeight = 90; // Precise navbar height
      const y = el.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-black/60 backdrop-blur-md border-b border-white/5 py-3 shadow-xl" : "py-5 bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-2 group">
          <img 
            src={`${import.meta.env.BASE_URL}logo.png`} 
            alt="Food Point Logo" 
            className="h-[40px] sm:h-[50px] object-contain"
          />
          <div className="text-right leading-tight">
            <div className="brand-mark text-xl sm:text-2xl text-white font-black tracking-widest">FOOD POINT</div>
            <div className="text-[9px] text-zinc-500 font-bold uppercase tracking-tighter">THE ART OF FOOD</div>
          </div>
        </button>

        <nav className="hidden lg:flex items-center gap-1">
          {MENU.map((c) => (
            <button 
              key={c.id} 
              onClick={() => scrollTo(c.id)} 
              className="px-3 py-2 text-[13px] font-extrabold text-zinc-400 hover:text-orange-500 transition-all uppercase"
            >
              {c.titleAr}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="tel:+201001549749" className="hidden md:flex btn-order h-[40px] px-5 text-xs items-center gap-2 !rounded-xl">
            <Phone size={14} /> 01001549749
          </a>
          <button onClick={() => setOpen(!open)} className="lg:hidden w-10 h-10 grid place-items-center rounded-xl glass text-white border-white/10">
            {open ? <X size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden absolute top-full left-0 right-0 m-4 glass rounded-[2rem] p-4 grid grid-cols-2 gap-3 shadow-2xl animate-in fade-in zoom-in duration-300">
          {MENU.map((c) => (
            <button key={c.id} onClick={() => scrollTo(c.id)} className="flex items-center gap-3 px-4 py-4 rounded-2xl bg-white/5 text-sm font-black text-white">
              <span className="text-xl">{c.icon}</span> {c.titleAr}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
