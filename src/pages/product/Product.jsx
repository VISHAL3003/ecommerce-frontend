import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  ArrowLeft,
  Check,
  Minus,
  PackageCheck,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  Zap,
} from "lucide-react";
import { fetchProductById } from "@/providers/redux/action/productsAction";
import { addToCart } from "@/providers/redux/action/cartAction";
import { createOrder } from "@/providers/redux/action/paymentAction";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const shoppingBenefits = [
  {
    icon: Truck,
    title: "Quick dispatch",
    text: "Packed fast so your order starts moving sooner.",
  },
  {
    icon: ShieldCheck,
    title: "Secure payment",
    text: "Checkout stays protected from cart to confirmation.",
  },
  {
    icon: PackageCheck,
    title: "Easy tracking",
    text: "Follow purchase updates from your account page.",
  },
];

const detailPoints = [
  "Selected for everyday usefulness and reliable quality",
  "Ships with ShopZone order support",
  "Designed for a clean, confident checkout experience",
];

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [activeImg, setActiveImg] = useState();
  const [qty, setQty] = useState(1);
  const product = useSelector((state) => state.products?.product?.productData);

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (product?.image_url) {
      setActiveImg(product.image_url);
    }
  }, [product]);

  if (!product || !product.id) {
    return (
      <div className="min-h-screen bg-[#f6f1e8] px-6 py-16 text-stone-900">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="aspect-square animate-pulse rounded-[2rem] bg-white shadow-sm" />
            <div className="flex flex-col justify-center">
              <div className="h-5 w-36 animate-pulse rounded-full bg-emerald-100" />
              <div className="mt-6 h-12 w-4/5 animate-pulse rounded-2xl bg-white" />
              <div className="mt-4 h-6 w-40 animate-pulse rounded-full bg-white" />
              <div className="mt-8 space-y-3">
                <div className="h-4 w-full animate-pulse rounded-full bg-white" />
                <div className="h-4 w-11/12 animate-pulse rounded-full bg-white" />
                <div className="h-4 w-2/3 animate-pulse rounded-full bg-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const stock = Number(product.stock) || 0;
  const isOutOfStock = stock <= 0;
  const subtotal = Number(product.price) * qty;

  const addToCartHandler = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;
    dispatch(addToCart({ product_id: item.id, quantity: qty }));
  };

  const buyNowHandler = (e, item) => {
    e.preventDefault();
    e.stopPropagation();

    if (item && !isOutOfStock) {
      dispatch(
        createOrder({
          amount: subtotal,
          product_id: item.id,
          product_quantity: qty,
        })
      );
      navigate("/checkout");
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f1e8] text-stone-900">
      <section className="relative overflow-hidden bg-stone-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(251,191,36,0.18),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.18),_transparent_25%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-8 lg:px-10 lg:py-10">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-sm font-semibold text-stone-200 transition hover:bg-white/12"
          >
            <ArrowLeft size={16} />
            Back to shop
          </Link>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-6 pb-16 lg:px-10">
        <section className="-mt-2 grid gap-8 py-8 lg:grid-cols-[1fr_0.9fr] lg:items-start">
          <div className="lg:sticky lg:top-6">
            <div className="overflow-hidden rounded-[2rem] bg-white p-3 shadow-[0_18px_60px_rgba(28,25,23,0.1)]">
              <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-[linear-gradient(135deg,#ecfdf5,#fef3c7)]">
                <div className="absolute left-5 top-5 z-10 inline-flex items-center gap-2 rounded-full bg-stone-950 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white">
                  <Sparkles size={14} className="text-amber-300" />
                  Featured
                </div>
                <img
                  src={activeImg}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-3 sm:max-w-md">
              {product.image_url && product.image_url.length > 0 && (
                <button
                  onClick={() => setActiveImg(product.image_url)}
                  className={`aspect-square overflow-hidden rounded-2xl border-2 bg-white p-1 transition ${
                    activeImg === product.image_url
                      ? "border-emerald-600"
                      : "border-transparent hover:border-stone-200"
                  }`}
                  type="button"
                >
                  <img
                    src={product.image_url}
                    alt={`${product.name} thumbnail`}
                    className="h-full w-full rounded-xl object-cover"
                  />
                </button>
              )}
            </div>
          </div>

          <div className="space-y-5">
            <div className="rounded-[2rem] bg-white p-6 shadow-[0_18px_60px_rgba(28,25,23,0.08)] sm:p-8">
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-800">
                  <Check size={15} />
                  {isOutOfStock ? "Currently unavailable" : `${stock} in stock`}
                </span>
                <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-800">
                  ShopZone pick
                </span>
              </div>

              <h1 className="text-4xl font-black tracking-[-0.04em] text-stone-950 md:text-5xl">
                {product.name}
              </h1>
              <p className="mt-4 text-3xl font-black text-emerald-700">
                {inr.format(product.price)}
              </p>
              <p className="mt-5 text-base leading-8 text-stone-600">
                {product.description ||
                  "A polished everyday find selected for a cleaner, easier shopping experience."}
              </p>

              <div className="mt-8 grid gap-3">
                {detailPoints.map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-3 rounded-2xl bg-[#f6f1e8] px-4 py-3 text-sm font-medium text-stone-700"
                  >
                    <Check size={16} className="shrink-0 text-emerald-700" />
                    {point}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] bg-stone-950 p-6 text-white shadow-[0_18px_60px_rgba(28,25,23,0.14)] sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-amber-300">
                    Quantity
                  </p>
                  <p className="mt-2 text-sm text-stone-300">
                    Subtotal: {inr.format(subtotal || 0)}
                  </p>
                </div>
                <QtyControl
                  value={qty}
                  onChange={setQty}
                  max={stock}
                  disabled={isOutOfStock}
                />
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <button
                  onClick={(e) => addToCartHandler(e, product)}
                  disabled={isOutOfStock}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-stone-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <ShoppingBag size={17} />
                  Add to Cart
                </button>
                <button
                  onClick={(e) => buyNowHandler(e, product)}
                  disabled={isOutOfStock}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Zap size={17} />
                  Buy Now
                </button>
              </div>

              <p className="mt-4 text-sm leading-6 text-stone-300">
                Checkout uses the selected quantity and takes you directly to payment.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {shoppingBenefits.map(({ icon: Icon, title, text }) => (
                <article key={title} className="rounded-2xl bg-white p-5 shadow-sm">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                    <Icon size={20} />
                  </div>
                  <h2 className="mt-4 font-bold text-stone-950">{title}</h2>
                  <p className="mt-2 text-sm leading-6 text-stone-600">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function QtyControl({ value, onChange, max, disabled }) {
  const safeMax = Math.max(1, Number(max) || 1);

  return (
    <div className="inline-flex h-12 items-stretch overflow-hidden rounded-full border border-white/15 bg-white/10">
      <button
        className="flex w-12 items-center justify-center text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={disabled || value <= 1}
        type="button"
        aria-label="Decrease quantity"
      >
        <Minus size={16} />
      </button>
      <input
        type="number"
        value={value}
        onChange={(e) =>
          onChange(Math.max(1, Math.min(safeMax, Number(e.target.value) || 1)))
        }
        disabled={disabled}
        className="w-16 border-x border-white/15 bg-transparent px-3 text-center text-sm font-semibold text-white outline-none disabled:opacity-50"
        min={1}
        max={safeMax}
      />
      <button
        className="flex w-12 items-center justify-center text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
        onClick={() => onChange(Math.min(safeMax, value + 1))}
        disabled={disabled || value >= safeMax}
        type="button"
        aria-label="Increase quantity"
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
