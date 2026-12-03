import React, { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { whatsappOrderUrl } from "../lib/whatsapp";

const SIZES = [
  { key: "S", label: "صغير" },
  { key: "M", label: "وسط" },
  { key: "L", label: "كبير" },
];

export const PizzaCard = ({ item }) => {
  const [size, setSize] = useState("M");
  const price = item.sizes[size];
  const sizeLabel = SIZES.find((s) => s.key === size)?.label;
  const priceText = `${price} ج.م`;
  const url = whatsappOrderUrl(item.name, priceText, sizeLabel);

  return (
    <div
      data-testid={`pizza-item-${item.id}`}
      className="menu-card glass card-noise flex flex-col"
    >
      <div className="img-wrap aspect-[4/3]">
        <img
          src={item.img}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src =
              "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80";
          }}
        />
        <div className="absolute top-3 right-3 z-10 price-tag rounded-xl px-3 py-1.5 brand-mark text-white text-lg leading-none">
          {price} <span className="text-xs mr-0.5">ج.م</span>
        </div>
        <div className="absolute top-3 left-3 z-10 glass rounded-lg px-2 py-1 text-[10px] font-bold text-white">
          🍕 بيتزا
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col gap-3">
        <div>
          <h3 className="text-lg font-black text-white leading-tight mb-1" dir="auto">
            {item.name}
          </h3>
          {item.description && (
            <p className="text-[13px] text-zinc-400 leading-snug line-clamp-2 mt-1 font-medium">
              {item.description}
            </p>
          )}
        </div>

        {/* Size picker */}
        <div className="flex gap-1.5">
          {SIZES.map((s) => (
            <button
              key={s.key}
              data-testid={`size-${item.id}-${s.key}`}
              onClick={() => setSize(s.key)}
              className={`size-pill ${
                size === s.key
                  ? "!bg-gradient-to-br !from-red-500 !to-orange-500 !border-transparent"
                  : ""
              }`}
            >
              <span className={`lbl ${size === s.key ? "!text-white/80" : ""}`}>
                {s.label}
              </span>
              <span className={`pr ${size === s.key ? "!text-white" : ""}`}>
                {item.sizes[s.key]}
              </span>
            </button>
          ))}
        </div>

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          data-testid={`order-btn-${item.id}`}
          className="btn-order w-full inline-flex items-center justify-center gap-2 text-sm mt-1"
        >
          <ShoppingBag size={16} />
          اطلب {sizeLabel}
        </a>
      </div>
    </div>
  );
};

export default PizzaCard;
