import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import MenuSection from "../components/MenuSection";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";

export default function Home() {
  const menuItemsNames = ["BURGER", "CRISPY", "PIZZA", "SHAWERMA", "MANA’ESH", "MEALS", "FRIES"];

  return (
    <div className="App">
      <div className="ambient-bg" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <Navbar />

      <main className="relative z-10">
        <Hero />

        {/* Marquee strip (Auto Scroll) */}
        <div className="marquee-strip">
          <div className="marquee-track uppercase">
            {[...Array(6)].map((_, i) => (
              <React.Fragment key={i}>
                {menuItemsNames.map((name) => (
                  <span key={`${name}-${i}`}>{name} <span className="text-red-500">✦</span> </span>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>

        <MenuSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
