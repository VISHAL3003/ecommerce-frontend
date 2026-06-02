import React from "react";
import { Clock3, ShieldCheck, Truck, Undo2 } from "lucide-react";

const benefits = [
  {
    icon: Truck,
    title: "Fast delivery",
    description: "Orders are packed quickly so your essentials arrive without the usual wait.",
  },
  {
    icon: ShieldCheck,
    title: "Secure payments",
    description: "Checkout is designed to feel simple, reliable, and protected end to end.",
  },
  {
    icon: Undo2,
    title: "Easy returns",
    description: "If something is not right, we keep the return process clear and low-stress.",
  },
  {
    icon: Clock3,
    title: "Always fresh",
    description: "Collections are updated often so the homepage never feels stale or repetitive.",
  },
];

const Benefits = () => (
  <section className="px-6 py-20 lg:px-10">
    <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-700">
          Why people stay
        </p>
        <h2 className="mt-3 text-3xl font-black tracking-[-0.03em] text-stone-950 md:text-4xl">
          A smoother store experience from first click to final delivery.
        </h2>
        <p className="mt-4 max-w-xl text-base leading-7 text-stone-600">
          We focused this experience around clarity, speed, and confidence so every
          part of the journey feels easier to trust.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {benefits.map(({ icon: Icon, title, description }) => (
          <article
            key={title}
            className="rounded-[2rem] bg-white p-6 shadow-[0_12px_40px_rgba(28,25,23,0.08)]"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <Icon size={22} />
            </div>
            <h3 className="mt-5 text-xl font-bold text-stone-950">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-stone-600">{description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Benefits;
