import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgePercent,
  CirclePlay,
  MoveRight,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import FeaturedProducts from "@/components/Home/Featured";
import Categories from "@/components/Home/Category";
import Benefits from "@/components/Home/WhyChoose";
import Testimonials from "@/components/Home/Testimonail";
import Newsletter from "@/components/Home/Newletter";

const highlights = [
  "Curated essentials for home, tech, and everyday style",
  "Fast dispatch, secure checkout, and simple returns",
  "Fresh collections updated every week",
];

const stats = [
  { label: "Happy shoppers", value: "12k+" },
  { label: "Top-rated items", value: "450+" },
  { label: "Average delivery", value: "48 hrs" },
];

const Home = () => {
  return (
    <div className="bg-stone-950 text-stone-900">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(251,191,36,0.18),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.18),_transparent_24%)]" />
        <div className="relative mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl gap-12 px-6 py-12 md:grid-cols-[1.1fr_0.9fr] md:items-center lg:px-10">
          <div className="text-white">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-sm text-stone-200 backdrop-blur">
              <Sparkles size={16} className="text-amber-300" />
              New season arrivals are live now
            </div>

            <h1 className="max-w-3xl text-5xl font-black leading-tight tracking-[-0.04em] md:text-6xl lg:text-7xl">
              Shopping that feels
              <span className="block text-amber-300">premium, quick, and easy.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-300">
              Discover standout finds across gadgets, essentials, and lifestyle picks,
              all wrapped in one modern storefront built for effortless browsing.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-stone-950 transition hover:bg-amber-300"
              >
                Explore collection
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Create account
              </Link>
            </div>

            <div className="mt-8 grid gap-3 text-sm text-stone-200 sm:grid-cols-3">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/6 p-4 backdrop-blur"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative pb-20 md:pb-24">
            <div className="absolute left-6 top-6 z-10 hidden max-w-[240px] rounded-[1.75rem] border border-white/15 bg-stone-950/70 p-5 text-white shadow-[0_18px_50px_rgba(0,0,0,0.35)] backdrop-blur-xl md:block">
              <div className="mb-3 flex items-center gap-2 text-sm text-amber-200">
                <Star size={16} className="fill-amber-300 text-amber-300" />
                Customer favourite
              </div>
              <p className="text-2xl font-black leading-tight">Weekend deals up to 40% off</p>
              <p className="mt-3 text-sm leading-6 text-stone-300">
                Limited-time picks selected for quick gifting and everyday upgrades.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-amber-300">
                Shop the edit
                <MoveRight size={16} />
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-stone-900/40 p-3 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur">
              <div className="absolute inset-x-3 bottom-3 z-[1] h-32 rounded-b-[1.5rem] bg-gradient-to-t from-stone-950/55 to-transparent" />
              <img
                src="/Banner/banner.jpg"
                alt="Featured shopping collection"
                className="h-[420px] w-full rounded-[1.5rem] object-cover md:h-[560px]"
              />

              <div className="absolute bottom-8 left-8 z-10 hidden max-w-[260px] rounded-[1.5rem] border border-white/15 bg-white/10 p-4 text-white shadow-xl backdrop-blur-lg sm:block">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-amber-300">
                    <CirclePlay size={18} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-stone-300">
                      Style highlight
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      A brighter, cleaner storefront mood
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-0 right-4 z-10 rounded-3xl bg-white p-5 shadow-2xl md:right-6 lg:right-[-1.5rem]">
              <div className="grid grid-cols-3 gap-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="min-w-[88px]">
                    <p className="text-2xl font-black text-stone-950">{stat.value}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-stone-500">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f6f1e8]">
        <div className="mx-auto grid max-w-7xl gap-4 px-6 py-6 text-sm text-stone-700 md:grid-cols-3 lg:px-10">
          <div className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-sm">
            <Truck size={18} className="text-emerald-600" />
            Free delivery on qualifying orders
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-sm">
            <ShieldCheck size={18} className="text-emerald-600" />
            Trusted payments with safer checkout
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-sm">
            <BadgePercent size={18} className="text-emerald-600" />
            Member-only offers and weekly drops
          </div>
        </div>
      </section>

      <div className="bg-[#f6f1e8]">
        <FeaturedProducts />
        <Categories />
        <Benefits />
        <Testimonials />
        <Newsletter />
      </div>
    </div>
  );
};

export default Home;
