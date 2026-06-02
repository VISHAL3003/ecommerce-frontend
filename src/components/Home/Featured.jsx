import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Garden Shovel",
    price: "Rs. 499",
    image: "/Featured/Shovel.png",
    accent: "From weekend planting to daily upkeep",
  },
  {
    id: 2,
    name: "Watering Can",
    price: "Rs. 799",
    image: "/Featured/watering.png",
    accent: "A simple essential with a cleaner silhouette",
  },
  {
    id: 3,
    name: "Pruning Shears",
    price: "Rs. 399",
    image: "/Featured/shears.jpeg",
    accent: "Built for precise, comfortable trimming",
  },
];

const FeaturedProducts = () => (
  <section className="px-6 py-20 lg:px-10">
    <div className="mx-auto max-w-7xl">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-700">
            Featured edit
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-[-0.03em] text-stone-950 md:text-4xl">
            Bestsellers picked to make everyday shopping feel sharper.
          </h2>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-sm font-semibold text-stone-700 transition hover:text-stone-950"
        >
          View all products
          <ArrowRight size={16} />
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {products.map((product) => (
          <article
            key={product.id}
            className="group overflow-hidden rounded-[2rem] bg-white shadow-[0_12px_40px_rgba(28,25,23,0.08)] transition hover:-translate-y-1"
          >
            <div className="bg-[linear-gradient(135deg,#ecfdf5,#fef3c7)] p-6">
              <img
                src={product.image}
                alt={product.name}
                className="h-56 w-full object-contain transition duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <p className="text-sm text-stone-500">{product.accent}</p>
              <h3 className="mt-2 text-xl font-bold text-stone-950">{product.name}</h3>
              <div className="mt-6 flex items-center justify-between">
                <p className="text-lg font-semibold text-emerald-700">{product.price}</p>
                <button className="rounded-full bg-stone-950 px-5 py-2 text-sm font-semibold text-white transition hover:bg-stone-800">
                  Add to cart
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturedProducts;
