import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { validatePayment } from "../../providers/redux/action/paymentAction";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

// Demo cart data
const cartItems = [
  { id: "p1", title: "Bypass Pruner", price: 799, qty: 1 },
  { id: "p2", title: "Garden Hose (15m)", price: 1499, qty: 1 },
];

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    payment: "cod",
  });

  const subtotal = cartItems.reduce((sum, it) => sum + it.price * it.qty, 0);
  const shipping = subtotal > 2000 ? 0 : 99;
  const total = subtotal + shipping;

  const onSubmit = (e) => {
    e.preventDefault();
    // alert(`Order placed! Total: ${inr.format(total)}`);
    // Replace with your order API call
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: orderData.amount,
      currency: "INR",
      name: "Gardenia",
      description: "Order Payment",
      order_id: orderData.orderId,
      handler: function (response) {
        console.log(response, 65);
        const paymentData = {
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,
        };
        console.log(paymentData, 70);
        dispatch(validatePayment(paymentData));
      },
      prefill: {
        name: orderData.customer_name,
        email: orderData.customer_email,
        contact: orderData.customer_mobile,
      },
      theme: { color: "#0c9902" },
    };
    console.log(options, 60);
    const rzp = new Razorpay(options);
    rzp.open();
  };

  const orderData = useSelector(
    (state) => state.payment?.paymentData?.paymentData
  );
  console.log(orderData, 20);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-8 lg:py-12">
        <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
          Checkout
        </h1>

        <form onSubmit={onSubmit} className="mt-6 grid gap-8 lg:grid-cols-3">
          {/* Billing / Shipping form */}
          <div className="lg:col-span-2 space-y-6">
            <Section title="Contact Information">
              <Input
                label="Full Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <Input
                label="Email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <Input
                label="Phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </Section>

            <Section title="Shipping Address">
              <Input
                label="Address"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="City"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
                <Input
                  label="State"
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                />
              </div>
              <Input
                label="ZIP Code"
                value={form.zip}
                onChange={(e) => setForm({ ...form, zip: e.target.value })}
              />
            </Section>

            <Section title="Payment Method">
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={form.payment === "cod"}
                    onChange={(e) =>
                      setForm({ ...form, payment: e.target.value })
                    }
                  />
                  Cash on Delivery
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={form.payment === "card"}
                    onChange={(e) =>
                      setForm({ ...form, payment: e.target.value })
                    }
                  />
                  Credit / Debit Card
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="payment"
                    value="upi"
                    checked={form.payment === "upi"}
                    onChange={(e) =>
                      setForm({ ...form, payment: e.target.value })
                    }
                  />
                  UPI / Net Banking
                </label>
              </div>
            </Section>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-slate-900">
                Order Summary
              </h2>
              <div className="divide-y divide-slate-200 text-sm">
                {cartItems.map((it) => (
                  <div
                    key={it.id}
                    className="flex items-center justify-between py-2"
                  >
                    <span>
                      {it.title} × {it.qty}
                    </span>
                    <span>{inr.format(it.price * it.qty)}</span>
                  </div>
                ))}
                <Row label="Subtotal" value={inr.format(subtotal)} />
                <Row
                  label="Shipping"
                  value={shipping === 0 ? "Free" : inr.format(shipping)}
                />
                <Row
                  label={<span className="font-semibold">Total</span>}
                  value={
                    <span className="font-semibold">{inr.format(total)}</span>
                  }
                />
              </div>

              <button
                type="submit"
                className="mt-6 w-full rounded-xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700"
              >
                Place Order
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="mb-3 text-base font-medium text-slate-900">{title}</h2>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function Input({ label, type = "text", value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-500"
      />
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between py-2">
      <div className="text-slate-600">{label}</div>
      <div>{value}</div>
    </div>
  );
}
