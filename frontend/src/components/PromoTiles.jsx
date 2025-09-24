import React from "react";

const tiles = [
  {
    title: "Singletrack Speed",
    cta: "Explore",
    image:
      "https://images.unsplash.com/photo-1518655048521-f130df041f66?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Trail Power",
    cta: "View Models",
    image:
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Road Bikes",
    cta: "Shop Now",
    image:
      "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=1600&auto=format&fit=crop",
  },
];

const PromoTiles = () => {
  return (
    <section className="bg-[#0f0f10]">
      <div className="container mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {tiles.map((t) => (
          <div
            key={t.title}
            className="relative rounded-xl overflow-hidden group"
          >
            <img
              src={t.image}
              alt={t.title}
              className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute inset-0 p-6 flex flex-col justify-between">
              <h3 className="text-white text-xl font-bold">{t.title}</h3>
              <button className="self-start px-4 py-2 bg-[#ff6a00] hover:bg-[#ff7f22] text-white rounded-md font-medium">
                {t.cta}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PromoTiles;
