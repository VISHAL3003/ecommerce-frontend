import React from "react";
import { Send } from "lucide-react";

const Newsletter = () => (
  <section className="px-6 py-20 lg:px-10">
    <div className="mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-[linear-gradient(135deg,#14532d,#1f2937,#78350f)] px-6 py-12 text-white shadow-[0_20px_70px_rgba(28,25,23,0.18)] md:px-12">
      <div className="grid gap-8 md:grid-cols-[1fr_0.9fr] md:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-300">
            Stay in the loop
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-[-0.03em] md:text-4xl">
            Weekly drops, practical picks, and special offers in one clean email.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-stone-200">
            Subscribe for first access to fresh arrivals and limited promotions without
            filling your inbox with noise.
          </p>
        </div>

        <form className="rounded-[2rem] bg-white p-4 text-stone-950 shadow-xl">
          <label htmlFor="newsletter-email" className="text-sm font-semibold">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            placeholder="Enter your email"
            className="mt-3 w-full rounded-2xl border border-stone-200 px-4 py-3 outline-none transition focus:border-emerald-600"
          />
          <button className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-stone-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-stone-800">
            Subscribe now
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  </section>
);

export default Newsletter;
