import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  ArrowRight,
  BadgePercent,
  CheckCircle2,
  ChevronLeft,
  Clock3,
  CreditCard,
  Minus,
  PackageCheck,
  Plus,
  ReceiptText,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
} from "lucide-react";
import {
  listCart,
  removeFromCart,
  updateCart,
} from "@/providers/redux/action/cartAction";
import { createOrder } from "@/providers/redux/action/paymentAction";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

const COUPONS = {
  SAVE10: { kind: "percent", value: 10, label: "10% off" },
  FLAT200: { kind: "flat", value: 200, label: "Rs. 200 off" },
  FREESHIP: { kind: "shipping", value: 0, label: "Free shipping" },
};

const SHIPPING_METHODS = [
  { id: "standard", label: "Standard", detail: "3-5 business days", cost: 99 },
  { id: "express", label: "Express", detail: "1-2 business days", cost: 199 },
];

const FREE_SHIP_THRESHOLD = 2499;
const TAX_RATE = 0.18;

export default function CartPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart?.carts?.cartData || []);
  const loading = useSelector((state) => state.cart?.loading);
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    try {
      const saved = localStorage.getItem("cart.coupon");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [shipping, setShipping] = useState(() => {
    try {
      return localStorage.getItem("cart.shipping") || "standard";
    } catch {
      return "standard";
    }
  });
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    dispatch(listCart());
  }, [dispatch]);

  useEffect(() => {
    localStorage.setItem("cart.coupon", JSON.stringify(appliedCoupon));
  }, [appliedCoupon]);

  useEffect(() => {
    localStorage.setItem("cart.shipping", shipping);
  }, [shipping]);

  const { subtotal, shippingCost, discount, tax, total, itemCount } =
    useMemo(() => {
      const sub = cart.reduce(
        (acc, item) => acc + getPrice(item) * getQuantity(item),
        0
      );
      const count = cart.reduce((acc, item) => acc + getQuantity(item), 0);
      const selected =
        SHIPPING_METHODS.find((method) => method.id === shipping) ||
        SHIPPING_METHODS[0];
      let shipCost = sub >= FREE_SHIP_THRESHOLD ? 0 : selected.cost;
      let disc = 0;

      if (appliedCoupon) {
        const coupon = COUPONS[appliedCoupon];
        if (coupon?.kind === "percent") {
          disc = Math.round((sub * coupon.value) / 100);
        }
        if (coupon?.kind === "flat") disc = coupon.value;
        if (coupon?.kind === "shipping") shipCost = 0;
        disc = clamp(disc, 0, sub);
      }

      const taxable = clamp(sub - disc + shipCost, 0, Infinity);
      const taxAmt = Math.round(taxable * TAX_RATE);

      return {
        subtotal: sub,
        shippingCost: shipCost,
        discount: disc,
        tax: taxAmt,
        total: taxable + taxAmt,
        itemCount: count,
      };
    }, [cart, appliedCoupon, shipping]);

  const remainingForFreeShip = clamp(
    FREE_SHIP_THRESHOLD - subtotal,
    0,
    FREE_SHIP_THRESHOLD
  );
  const freeShipProgress = clamp((subtotal / FREE_SHIP_THRESHOLD) * 100, 0, 100);

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    if (!COUPONS[code]) {
      alert("Invalid coupon code");
      return;
    }
    setAppliedCoupon(code);
    setCouponInput("");
  };

  const handleQtyChange = async (item, nextQuantity, action) => {
    const id = getCartId(item);
    const currentQuantity = getQuantity(item);
    const cartAction =
      action || (nextQuantity > currentQuantity ? "increment" : "decrement");
    const quantity = Math.abs(nextQuantity - currentQuantity);

    if (!id || quantity === 0) return;
    setUpdatingId(id);
    try {
      await dispatch(updateCart(id, quantity, cartAction));
      await dispatch(listCart());
    } finally {
      setUpdatingId(null);
    }
  };

  const handleRemove = async (item) => {
    const id = getCartId(item);
    if (!id) return;

    setUpdatingId(id);
    try {
      await dispatch(removeFromCart(id));
      await dispatch(listCart());
    } finally {
      setUpdatingId(null);
    }
  };

  const onCheckout = () => {
    dispatch(createOrder());
    navigate("/checkout");
  };

  return (
    <div className="min-h-screen bg-[#f6f1e8]">
      <section className="relative overflow-hidden bg-stone-950 text-white">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,_rgba(16,185,129,0.22),_transparent_34%),linear-gradient(300deg,_rgba(251,191,36,0.18),_transparent_32%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-stone-300 transition hover:text-white"
          >
            <ChevronLeft size={16} />
            Continue shopping
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-sm text-stone-200 backdrop-blur">
                <ShoppingBag size={16} className="text-amber-300" />
                {itemCount} {itemCount === 1 ? "item" : "items"} ready
              </div>
              <h1 className="mt-5 max-w-3xl text-4xl font-black tracking-[-0.04em] md:text-6xl">
                Review your cart before checkout.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-300">
                Confirm quantities, choose a delivery speed, and apply a coupon
                before placing your order.
              </p>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/8 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.28)] backdrop-blur-xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-amber-300">
                    Cart total
                  </p>
                  <p className="mt-2 text-4xl font-black">{inr.format(total)}</p>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-300">
                  <ReceiptText size={28} />
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <HeroStat
                  icon={<Truck size={16} className="text-amber-300" />}
                  label="Shipping"
                  value={shippingCost === 0 ? "Free" : inr.format(shippingCost)}
                />
                <HeroStat
                  icon={<ShieldCheck size={16} className="text-amber-300" />}
                  label="GST included"
                  value={inr.format(tax)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        {cart.length === 0 && !loading ? (
          <EmptyState />
        ) : (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px]">
            <section className="space-y-5">
              <div className="flex flex-col gap-4 rounded-[2rem] bg-white p-5 shadow-[0_12px_40px_rgba(28,25,23,0.08)] sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">
                    Your selection
                  </p>
                  <h2 className="mt-2 text-2xl font-black text-stone-950">
                    {cart.length} cart {cart.length === 1 ? "item" : "items"}
                  </h2>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#f6f1e8] px-4 py-2 text-sm font-semibold text-stone-700">
                  <PackageCheck size={16} className="text-emerald-700" />
                  Stock checked
                </div>
              </div>

              {cart.map((item) => (
                <CartRow
                  key={getCartId(item)}
                  item={item}
                  disabled={updatingId === getCartId(item)}
                  onRemove={() => handleRemove(item)}
                  onQtyChange={(quantity) => handleQtyChange(item, quantity)}
                />
              ))}
            </section>

            <aside className="lg:sticky lg:top-6 lg:self-start">
              <div className="rounded-[2rem] bg-white p-6 shadow-[0_12px_40px_rgba(28,25,23,0.08)]">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">
                      Summary
                    </p>
                    <h2 className="mt-2 text-2xl font-black text-stone-950">
                      Order details
                    </h2>
                  </div>
                  <CreditCard size={24} className="text-stone-400" />
                </div>

                <FreeShippingMeter
                  remaining={remainingForFreeShip}
                  progress={freeShipProgress}
                />

                <CouponBox
                  value={couponInput}
                  appliedCoupon={appliedCoupon}
                  onChange={setCouponInput}
                  onApply={applyCoupon}
                  onRemove={() => setAppliedCoupon(null)}
                />

                <div className="mt-6">
                  <p className="text-sm font-bold text-stone-950">
                    Delivery speed
                  </p>
                  <div className="mt-3 grid gap-3">
                    {SHIPPING_METHODS.map((method) => (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setShipping(method.id)}
                        className={[
                          "flex items-center gap-3 rounded-[1.25rem] border px-4 py-3 text-left transition",
                          shipping === method.id
                            ? "border-emerald-600 bg-emerald-50"
                            : "border-stone-200 hover:border-stone-300 hover:bg-stone-50",
                        ].join(" ")}
                      >
                        <span
                          className={[
                            "flex h-10 w-10 items-center justify-center rounded-2xl",
                            shipping === method.id
                              ? "bg-emerald-600 text-white"
                              : "bg-stone-100 text-stone-500",
                          ].join(" ")}
                        >
                          <Clock3 size={18} />
                        </span>
                        <span className="flex-1">
                          <span className="block text-sm font-bold text-stone-950">
                            {method.label}
                          </span>
                          <span className="block text-xs text-stone-500">
                            {method.detail}
                          </span>
                        </span>
                        <span className="text-sm font-bold text-stone-950">
                          {subtotal >= FREE_SHIP_THRESHOLD
                            ? "Free"
                            : inr.format(method.cost)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6 divide-y divide-stone-200 text-sm">
                  <SummaryRow label="Subtotal" value={inr.format(subtotal)} />
                  {discount > 0 && (
                    <SummaryRow
                      label="Discount"
                      value={`- ${inr.format(discount)}`}
                      tone="success"
                    />
                  )}
                  <SummaryRow
                    label="Shipping"
                    value={shippingCost === 0 ? "Free" : inr.format(shippingCost)}
                  />
                  <SummaryRow
                    label={`GST (${Math.round(TAX_RATE * 100)}%)`}
                    value={inr.format(tax)}
                  />
                  <SummaryRow
                    label={<span className="font-black text-stone-950">Total</span>}
                    value={
                      <span className="text-xl font-black text-stone-950">
                        {inr.format(total)}
                      </span>
                    }
                  />
                </div>

                <button
                  type="button"
                  onClick={onCheckout}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-stone-950 px-5 py-4 text-sm font-bold text-white transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-60"
                  disabled={cart.length === 0}
                >
                  Proceed to checkout
                  <ArrowRight size={18} />
                </button>

                <div className="mt-5 flex items-center gap-3 rounded-[1.25rem] bg-[#f6f1e8] px-4 py-3 text-sm text-stone-600">
                  <ShieldCheck size={18} className="shrink-0 text-emerald-700" />
                  Secure checkout with protected payment verification.
                </div>
              </div>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}

function CartRow({ item, disabled, onRemove, onQtyChange }) {
  const product = item.product || {};
  const quantity = getQuantity(item);
  const price = getPrice(item);
  const max = product.current_stock || product.stock || 99;

  return (
    <article className="rounded-[2rem] bg-white p-4 shadow-[0_12px_40px_rgba(28,25,23,0.08)] transition hover:shadow-[0_16px_50px_rgba(28,25,23,0.11)] sm:p-5">
      <div className="grid gap-5 sm:grid-cols-[140px_minmax(0,1fr)]">
        <Link
          to={`/products/${item.product_id || product.id || ""}`}
          className="aspect-square overflow-hidden rounded-[1.5rem] bg-stone-100"
        >
          <img
            src={product.image_url}
            alt={product.name || "Product image"}
            className="h-full w-full object-cover transition duration-500 hover:scale-105"
            loading="lazy"
          />
        </Link>

        <div className="flex min-w-0 flex-col">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-700">
                Garden essential
              </p>
              <h3 className="mt-2 text-xl font-black text-stone-950">
                {product.name || "Cart item"}
              </h3>
              <p className="mt-2 text-sm leading-6 text-stone-500">
                {product.description || "Ready for checkout from your cart."}
              </p>
            </div>
            <div className="shrink-0 text-left sm:text-right">
              <p className="text-sm text-stone-500">{inr.format(price)} each</p>
              <p className="mt-1 text-2xl font-black text-stone-950">
                {inr.format(price * quantity)}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <QtyControl
                value={quantity}
                max={max}
                disabled={disabled}
                onChange={onQtyChange}
              />
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
                <CheckCircle2 size={14} />
                {max} in stock
              </span>
            </div>

            <button
              type="button"
              onClick={onRemove}
              disabled={disabled}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-rose-100 px-4 py-2 text-sm font-bold text-rose-600 transition hover:border-rose-200 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Trash2 size={16} />
              Remove
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function QtyControl({ value, onChange, max = 99, disabled }) {
  const safeMax = Math.max(max, 1);

  return (
    <div className="inline-flex h-12 items-center overflow-hidden rounded-full border border-stone-200 bg-stone-50">
      <button
        type="button"
        aria-label="Decrease quantity"
        className="flex h-12 w-12 items-center justify-center text-stone-700 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
        onClick={() => onChange(clamp(value - 1, 1, safeMax))}
        disabled={disabled || value <= 1}
      >
        <Minus size={16} />
      </button>
      <input
        aria-label="Quantity"
        type="number"
        value={value}
        onChange={(event) =>
          onChange(clamp(parseInt(event.target.value || "1", 10), 1, safeMax))
        }
        className="h-12 w-14 bg-transparent text-center text-sm font-bold text-stone-950 outline-none"
        min={1}
        max={safeMax}
        disabled={disabled}
      />
      <button
        type="button"
        aria-label="Increase quantity"
        className="flex h-12 w-12 items-center justify-center text-stone-700 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
        onClick={() => onChange(clamp(value + 1, 1, safeMax))}
        disabled={disabled || value >= safeMax}
      >
        <Plus size={16} />
      </button>
    </div>
  );
}

function CouponBox({
  value,
  appliedCoupon,
  onChange,
  onApply,
  onRemove,
}) {
  return (
    <div className="mt-6 rounded-[1.5rem] border border-stone-200 p-4">
      <div className="flex items-center gap-2 text-sm font-bold text-stone-950">
        <BadgePercent size={18} className="text-emerald-700" />
        Coupon code
      </div>

      {appliedCoupon ? (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-emerald-50 px-4 py-3">
          <div>
            <p className="text-sm font-black text-emerald-800">
              {appliedCoupon}
            </p>
            <p className="text-xs text-emerald-700">
              {COUPONS[appliedCoupon]?.label} applied
            </p>
          </div>
          <button
            type="button"
            onClick={onRemove}
            className="text-sm font-bold text-rose-600 hover:text-rose-700"
          >
            Remove
          </button>
        </div>
      ) : (
        <div className="mt-4 flex gap-2">
          <input
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="SAVE10"
            className="min-w-0 flex-1 rounded-full border border-stone-200 bg-[#f6f1e8] px-4 py-3 text-sm font-semibold text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-emerald-600"
          />
          <button
            type="button"
            onClick={onApply}
            className="rounded-full bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-500"
          >
            Apply
          </button>
        </div>
      )}
    </div>
  );
}

function FreeShippingMeter({ remaining, progress }) {
  return (
    <div className="mt-6 rounded-[1.5rem] bg-[#f6f1e8] p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-emerald-700">
          <Truck size={18} />
        </div>
        <div className="flex-1">
          <p className="text-sm font-bold text-stone-950">
            {remaining === 0
              ? "Free shipping unlocked"
              : `${inr.format(remaining)} away from free shipping`}
          </p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
            <div
              className="h-full rounded-full bg-emerald-600 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroStat({ icon, label, value }) {
  return (
    <div className="rounded-2xl bg-white/8 p-4">
      <div className="flex items-center gap-2 text-stone-300">
        {icon}
        <span className="text-xs uppercase tracking-[0.2em]">{label}</span>
      </div>
      <p className="mt-2 text-xl font-black text-white">{value}</p>
    </div>
  );
}

function SummaryRow({ label, value, tone }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div className="text-stone-500">{label}</div>
      <div
        className={
          tone === "success"
            ? "font-bold text-emerald-700"
            : "font-bold text-stone-800"
        }
      >
        {value}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <section className="rounded-[2rem] bg-white px-6 py-14 text-center shadow-[0_12px_40px_rgba(28,25,23,0.08)]">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[1.5rem] bg-[#f6f1e8] text-emerald-700">
        <ShoppingBag size={36} />
      </div>
      <h2 className="mt-6 text-3xl font-black text-stone-950">
        Your cart is empty
      </h2>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-stone-500">
        Add a few garden essentials and they will show up here for a faster
        checkout.
      </p>
      <Link
        to="/shop"
        className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-stone-950 px-6 py-3 text-sm font-bold text-white transition hover:bg-stone-800"
      >
        Browse products
        <ArrowRight size={18} />
      </Link>
    </section>
  );
}

function getCartId(item) {
  return item.id || item.cart_id || item._id;
}

function getQuantity(item) {
  return Number(item.quantity || item.qty || 1);
}

function getPrice(item) {
  return Number(item.product?.price || item.price || 0);
}
