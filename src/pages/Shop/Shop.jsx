import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BadgePercent,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";
import { fetchProducts } from "@/providers/redux/action/productsAction";
import { addToCart } from "@/providers/redux/action/cartAction";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const trustPoints = [
  {
    icon: Truck,
    title: "Quick dispatch",
    text: "Fast processing on the products you want most.",
  },
  {
    icon: ShieldCheck,
    title: "Secure checkout",
    text: "Protected payments with a smoother buying flow.",
  },
  {
    icon: BadgePercent,
    title: "Fresh deals",
    text: "Weekly offers across trending essentials and gifts.",
  },
];

const Shop = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const productsState = useSelector(
    (state) => state.products?.products?.productsData
  );

  useEffect(() => {
    if (!productsState || productsState.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, productsState]);

  const addToCartHandler = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart({ product_id: item.id, quantity: 1 }));
  };

  const buyNowHandler = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(`/products/${item.id}`);
  };

  return (
    <div className="bg-[#f6f1e8] text-stone-900">
      <section className="relative overflow-hidden bg-stone-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(251,191,36,0.18),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.18),_transparent_25%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-sm text-stone-200 backdrop-blur">
                <Sparkles size={16} className="text-amber-300" />
                Curated collection
              </div>
              <h1 className="mt-6 max-w-3xl text-4xl font-black tracking-[-0.04em] md:text-6xl">
                Discover a shop page that feels as polished as the home experience.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-300">
                Browse practical essentials, giftable finds, and standout products in a
                cleaner layout designed to help people scan, compare, and buy faster.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 text-sm text-stone-200">
                <span className="rounded-full border border-white/15 bg-white/8 px-4 py-2">
                  Trending now
                </span>
                <span className="rounded-full border border-white/15 bg-white/8 px-4 py-2">
                  Fast movers
                </span>
                <span className="rounded-full border border-white/15 bg-white/8 px-4 py-2">
                  Everyday picks
                </span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[2rem] bg-white/8 p-6 backdrop-blur">
                <p className="text-sm uppercase tracking-[0.24em] text-amber-300">
                  Collection size
                </p>
                <p className="mt-3 text-4xl font-black text-white">
                  {productsState?.length ?? 0}+
                </p>
                <p className="mt-3 text-sm leading-6 text-stone-300">
                  Products available to browse right now across multiple categories.
                </p>
              </div>
              <div className="rounded-[2rem] bg-white p-6 text-stone-950 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                    <ShoppingBag size={22} />
                  </div>
                  <div>
                    <p className="text-sm text-stone-500">Ready to shop</p>
                    <p className="text-lg font-bold">Clean cards, faster decisions</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-stone-600">
                  Each product card is designed to surface the essentials quickly without
                  feeling crowded.
                </p>
                <Link
                  to="/"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-stone-950"
                >
                  Back to home
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-6 py-6 md:grid-cols-3 lg:px-10">
        {trustPoints.map(({ icon: Icon, title, text }) => (
          <article key={title} className="rounded-2xl bg-white px-5 py-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <Icon size={18} />
              </div>
              <div>
                <h2 className="font-semibold text-stone-950">{title}</h2>
                <p className="text-sm text-stone-600">{text}</p>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-6 lg:px-10">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-700">
              All products
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-[-0.03em] text-stone-950 md:text-4xl">
              Browse the full catalog in a layout built to feel sharper and easier to trust.
            </h2>
          </div>
          <p className="text-sm text-stone-600">
            {productsState?.length ?? 0} products available
          </p>
        </div>

        {!productsState ? (
          <div className="rounded-[2rem] bg-white px-6 py-16 text-center shadow-sm">
            <p className="text-lg font-semibold text-stone-950">Loading products...</p>
            <p className="mt-2 text-sm text-stone-600">
              We are preparing the latest items for this collection.
            </p>
          </div>
        ) : productsState.length === 0 ? (
          <div className="rounded-[2rem] bg-white px-6 py-16 text-center shadow-sm">
            <p className="text-lg font-semibold text-stone-950">No products found</p>
            <p className="mt-2 text-sm text-stone-600">
              Check back soon as new items are added regularly.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {productsState.map((item, index) => (
              <Link to={`/products/${item.id}`} key={item.id} className="group">
                <article className="h-full overflow-hidden rounded-[2rem] bg-white shadow-[0_12px_40px_rgba(28,25,23,0.08)] transition duration-300 hover:-translate-y-1">
                  <div className="relative overflow-hidden bg-[linear-gradient(135deg,#ecfdf5,#fef3c7)] p-6">
                    <div className="absolute left-5 top-5 rounded-full bg-stone-950 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                      {index < 3 ? "Top pick" : "In stock"}
                    </div>
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-bold text-stone-950">{item.name}</h3>
                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-stone-600">
                          {item.description || "A practical pick selected for quality, utility, and a cleaner shopping experience."}
                        </p>
                      </div>
                      <ArrowRight
                        size={18}
                        className="mt-1 shrink-0 text-stone-400 transition group-hover:text-stone-950"
                      />
                    </div>

                    <div className="mt-6 flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-stone-400">
                          Price
                        </p>
                        <p className="mt-1 text-xl font-black text-emerald-700">
                          {inr.format(item.price)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex gap-3">
                      <button
                        onClick={(e) => addToCartHandler(e, item)}
                        className="flex-1 rounded-full bg-stone-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-stone-800"
                      >
                        Add to cart
                      </button>
                      <button
                        onClick={(e) => buyNowHandler(e, item)}
                        className="rounded-full border border-stone-200 px-5 py-3 text-sm font-semibold text-stone-700 transition hover:border-stone-300 hover:bg-stone-50"
                      >
                        View
                      </button>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Shop;
