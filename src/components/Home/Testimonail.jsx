import React from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Aman Verma",
    role: "Repeat customer",
    review:
      "The layout feels cleaner, the checkout is quick, and the product quality has been consistently solid.",
  },
  {
    name: "Riya Sharma",
    role: "Home decor shopper",
    review:
      "I found what I needed without digging through clutter. It feels curated instead of overwhelming.",
  },
  {
    name: "Nisha Patel",
    role: "Gift buyer",
    review:
      "Fast delivery and a much more premium feel than I expected. I would absolutely order again.",
  },
];

const Testimonials = () => (
  <section className="bg-stone-950 px-6 py-20 text-white lg:px-10">
    <div className="mx-auto max-w-7xl">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-300">
          Social proof
        </p>
        <h2 className="mt-3 text-3xl font-black tracking-[-0.03em] md:text-4xl">
          Shoppers keep coming back because the experience feels effortless.
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <article
            key={t.name}
            className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur"
          >
            <div className="mb-5 flex gap-1 text-amber-300">
              {[...Array(5)].map((_, index) => (
                <Star key={index} size={16} className="fill-current" />
              ))}
            </div>
            <p className="text-base leading-7 text-stone-200">"{t.review}"</p>
            <div className="mt-6">
              <p className="font-semibold">{t.name}</p>
              <p className="text-sm text-stone-400">{t.role}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
