import React from "react";
import { ShoppingBag, Plus } from "lucide-react";
import { whatsappOrderUrl } from "../lib/whatsapp";

export const MenuCard = ({ item }) => {
  const priceText = item.priceLabel ? item.priceLabel : `${item.price} ج.م`;
  const url = whatsappOrderUrl(item.name, priceText);

  return (
    <div
      data-testid={`menu-item-${item.id}`}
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
              "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80";
          }}
        />
        {/* Price tag */}
        <div className="absolute top-3 right-3 z-10 price-tag rounded-xl px-3 py-1.5 brand-mark text-white text-lg leading-none">
          {item.priceLabel ? item.priceLabel : `${item.price} `}
          {!item.priceLabel && <span className="text-xs mr-0.5">ج.م</span>}
        </div>

        {(item.addon || item.drink) && (
          <div className="absolute top-3 left-3 z-10 glass rounded-lg px-2 py-1 text-[10px] font-bold text-white flex items-center gap-1">
            {item.addon ? <Plus size={10} /> : null}
            {item.addon ? "إضافة" : "مشروب"}
          </div>
        )}
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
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

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          data-testid={`order-btn-${item.id}`}
          className="btn-order w-full inline-flex items-center justify-center gap-2 text-sm"
        >
          <ShoppingBag size={16} />
          اطلب الآن
        </a>
      </div>
    </div>
  );
};

export default MenuCard;
