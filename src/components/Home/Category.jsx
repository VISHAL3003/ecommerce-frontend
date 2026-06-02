import React from "react";
import { ArrowUpRight } from "lucide-react";

const categories = [
  {
    id: 1,
    name: "Gardening Tools",
    image: "/Featured/category-gardening.jfif",
    description: "Handpicked tools for cleaner, easier outdoor work.",
  },
  {
    id: 2,
    name: "Outdoor Decor",
    image: "/Featured/category-decor.avif",
    description: "Warm accents that make your patio or balcony feel finished.",
  },
  {
    id: 3,
    name: "Planters and Pots",
    image: "/Featured/category-pots.jpg",
    description: "Shapes and textures that elevate every corner of the home.",
  },
];

const Categories = () => (
  <section className="bg-[#efe7d8] px-6 py-20 lg:px-10">
    <div className="mx-auto max-w-7xl">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-700">
          Browse by category
        </p>
        <h2 className="mt-3 text-3xl font-black tracking-[-0.03em] text-stone-950 md:text-4xl">
          Explore collections designed around how people really shop.
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {categories.map((cat) => (
          <article
            key={cat.id}
            className="group overflow-hidden rounded-[2rem] bg-stone-950 text-white"
          >
            <div className="overflow-hidden">
              <img
                src={cat.image}
                alt={cat.name}
                className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-2xl font-bold">{cat.name}</h3>
                <div className="rounded-full border border-white/15 p-2 text-amber-300">
                  <ArrowUpRight size={18} />
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-stone-300">{cat.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Categories;
