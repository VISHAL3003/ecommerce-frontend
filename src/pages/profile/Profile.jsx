import { useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import {
  BadgeCheck,
  CreditCard,
  LogOut,
  Mail,
  MapPin,
  Package,
  Phone,
  PlusCircle,
  Save,
  Settings,
  Sparkles,
  UserRound,
} from "lucide-react";
import secureLocalStorage from "react-secure-storage";
import { logout } from "@/providers/redux/action/authAction";
import { useAuth } from "@/context/AuthContext";

const orders = [
  { id: "ORD1234", date: "01 Aug 2025", total: "Rs. 1,499", status: "Delivered" },
  { id: "ORD1235", date: "18 Jul 2025", total: "Rs. 799", status: "Shipped" },
  { id: "ORD1236", date: "05 Jul 2025", total: "Rs. 2,199", status: "Cancelled" },
];

const tabStyles = (active) =>
  [
    "inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition",
    active
      ? "bg-stone-950 text-white shadow-sm"
      : "bg-white text-stone-600 hover:bg-stone-100 hover:text-stone-950",
  ].join(" ");

const statusStyles = {
  Delivered: "bg-emerald-100 text-emerald-700",
  Shipped: "bg-amber-100 text-amber-700",
  Cancelled: "bg-rose-100 text-rose-700",
};

const formatAddress = (address) => {
  if (!address) return "";
  if (typeof address === "string") return address;
  if (Array.isArray(address)) {
    return address.map(formatAddress).filter(Boolean).join(", ");
  }
  if (typeof address === "object") {
    return Object.values(address).map(formatAddress).filter(Boolean).join(", ");
  }
  return String(address);
};

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("orders");
  const dispatch = useDispatch();
  const { setToken } = useAuth();

  const storedProfile = useMemo(() => {
    const storedUser = secureLocalStorage.getItem("user");
    return (
      typeof storedUser === "string"
        ? (() => {
            try {
              return JSON.parse(storedUser);
            } catch {
              return null;
            }
          })()
        : storedUser && typeof storedUser === "object"
          ? storedUser
          : null
    );
  }, []);

  const [userProfile, setUserProfile] = useState(storedProfile);
  const storedAddress = formatAddress(storedProfile?.address);
  const [showAddressForm, setShowAddressForm] = useState(
    !storedAddress
  );
  const [addressValue, setAddressValue] = useState(storedAddress);

  const user = useMemo(() => {
    const firstName = userProfile?.first_name || userProfile?.firstName || "";
    const lastName = userProfile?.last_name || userProfile?.lastName || "";
    const fallbackName = [firstName, lastName].filter(Boolean).join(" ");
    const name = userProfile?.name || fallbackName || "ShopZone Member";
    const email = userProfile?.email || "No email added";
    const phone = userProfile?.phone || "No phone added";
    const address = formatAddress(userProfile?.address);

    return {
      name,
      email,
      phone,
      address,
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`,
    };
  }, [userProfile]);

  const hasAddress = Boolean(user.address.trim());

  const handleLogout = () => {
    setToken(null);
    dispatch(logout());
  };

  const handleAddressSubmit = (event) => {
    event.preventDefault();

    const nextAddress = addressValue.trim();
    if (!nextAddress) return;

    const updatedUser = {
      ...(userProfile || {}),
      address: nextAddress,
    };

    secureLocalStorage.setItem("user", JSON.stringify(updatedUser));
    setUserProfile(updatedUser);
    setAddressValue(nextAddress);
    setShowAddressForm(false);
  };

  return (
    <div className="bg-[#f6f1e8]">
      <section className="relative overflow-hidden bg-stone-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(251,191,36,0.18),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.18),_transparent_25%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-18">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-sm text-stone-200 backdrop-blur">
                <Sparkles size={16} className="text-amber-300" />
                Personal account hub
              </div>
              <h1 className="mt-6 max-w-3xl text-4xl font-black tracking-[-0.04em] md:text-6xl">
                Your profile, orders, and account settings in one cleaner space.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-300">
                Track recent purchases, manage account details, and keep your shopping
                experience feeling organized and easy to return to.
              </p>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/8 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.28)] backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="h-18 w-18 rounded-2xl border border-white/10 bg-white/10 object-cover"
                />
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-amber-300">
                    Welcome back
                  </p>
                  <h2 className="mt-2 text-2xl font-black">{user.name}</h2>
                  <p className="text-sm text-stone-300">{user.email}</p>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/8 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-stone-400">
                    Orders placed
                  </p>
                  <p className="mt-2 text-3xl font-black text-white">{orders.length}</p>
                </div>
                <div className="rounded-2xl bg-white/8 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-stone-400">
                    Account status
                  </p>
                  <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-emerald-400/15 px-3 py-1 text-sm font-semibold text-emerald-300">
                    <BadgeCheck size={16} />
                    Verified member
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <aside className="rounded-[2rem] bg-white p-6 shadow-[0_12px_40px_rgba(28,25,23,0.08)]">
            <div className="flex items-center gap-4">
              <img
                src={user.avatar}
                alt={user.name}
                className="h-20 w-20 rounded-[1.5rem] bg-stone-100 object-cover"
              />
              <div>
                <h2 className="text-2xl font-black text-stone-950">{user.name}</h2>
                <p className="mt-1 text-sm text-stone-500">Member dashboard</p>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <InfoRow icon={Mail} label="Email" value={user.email} />
              <InfoRow icon={Phone} label="Phone" value={user.phone} />
              {hasAddress ? (
                <InfoRow icon={MapPin} label="Address" value={user.address} />
              ) : (
                <MissingAddressCard
                  onAdd={() => {
                    setActiveTab("settings");
                    setShowAddressForm(true);
                  }}
                />
              )}
            </div>

            <div className="mt-8 rounded-[1.5rem] bg-[#f6f1e8] p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">
                Quick access
              </p>
              <div className="mt-4 grid gap-3">
                <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3">
                  <Package size={18} className="text-emerald-700" />
                  <span className="text-sm font-medium text-stone-700">
                    Order tracking and recent purchases
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3">
                  <CreditCard size={18} className="text-emerald-700" />
                  <span className="text-sm font-medium text-stone-700">
                    Billing and payment preferences
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3">
                  <UserRound size={18} className="text-emerald-700" />
                  <span className="text-sm font-medium text-stone-700">
                    Personal details and account access
                  </span>
                </div>
              </div>
            </div>
          </aside>

          <div>
            <div className="flex flex-wrap gap-3">
              <button
                className={tabStyles(activeTab === "orders")}
                onClick={() => setActiveTab("orders")}
              >
                <Package size={16} />
                Orders
              </button>
              <button
                className={tabStyles(activeTab === "settings")}
                onClick={() => setActiveTab("settings")}
              >
                <Settings size={16} />
                Settings
              </button>
            </div>

            {activeTab === "orders" && (
              <div className="mt-6 rounded-[2rem] bg-white p-6 shadow-[0_12px_40px_rgba(28,25,23,0.08)]">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">
                      Order history
                    </p>
                    <h3 className="mt-2 text-2xl font-black text-stone-950">
                      Recent purchases and delivery updates
                    </h3>
                  </div>
                  <p className="text-sm text-stone-500">{orders.length} recent orders</p>
                </div>

                <div className="mt-6 space-y-4">
                  {orders.map((order) => (
                    <article
                      key={order.id}
                      className="rounded-[1.75rem] border border-stone-200 p-5 transition hover:border-stone-300 hover:bg-stone-50"
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="text-xs uppercase tracking-[0.22em] text-stone-400">
                            Order ID
                          </p>
                          <p className="mt-1 text-lg font-bold text-stone-950">
                            #{order.id}
                          </p>
                          <p className="mt-2 text-sm text-stone-500">{order.date}</p>
                        </div>

                        <div className="flex flex-col gap-3 sm:items-end">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[order.status]}`}
                          >
                            {order.status}
                          </span>
                          <p className="text-lg font-black text-emerald-700">
                            {order.total}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "settings" && (
              <div className="mt-6 rounded-[2rem] bg-white p-6 shadow-[0_12px_40px_rgba(28,25,23,0.08)]">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">
                  Account settings
                </p>
                <h3 className="mt-2 text-2xl font-black text-stone-950">
                  Manage access and profile preferences
                </h3>

                <div className="mt-6 grid gap-4">
                  <div className="rounded-[1.5rem] border border-stone-200 px-5 py-4">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="font-semibold text-stone-950">
                          Delivery address
                        </p>
                        <p className="mt-1 text-sm leading-6 text-stone-500">
                          {hasAddress
                            ? user.address
                            : "Add an address so checkout and delivery details are ready when you need them."}
                        </p>
                      </div>
                      {hasAddress && !showAddressForm && (
                        <button
                          type="button"
                          onClick={() => {
                            setAddressValue(user.address);
                            setShowAddressForm(true);
                          }}
                          className="inline-flex shrink-0 items-center justify-center rounded-full bg-stone-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-stone-800"
                        >
                          Edit
                        </button>
                      )}
                    </div>

                    {showAddressForm && (
                      <AddressForm
                        value={addressValue}
                        onChange={setAddressValue}
                        onSubmit={handleAddressSubmit}
                        onCancel={
                          hasAddress
                            ? () => {
                                setAddressValue(user.address);
                                setShowAddressForm(false);
                              }
                            : undefined
                        }
                      />
                    )}
                  </div>

                  <button className="flex items-center justify-between rounded-[1.5rem] border border-stone-200 px-5 py-4 text-left transition hover:border-stone-300 hover:bg-stone-50">
                    <div>
                      <p className="font-semibold text-stone-950">Change password</p>
                      <p className="mt-1 text-sm text-stone-500">
                        Update your password to keep your account secure.
                      </p>
                    </div>
                    <Settings size={18} className="text-stone-400" />
                  </button>

                  <button
                    onClick={handleLogout}
                    className="flex items-center justify-between rounded-[1.5rem] bg-rose-500 px-5 py-4 text-left text-white transition hover:bg-rose-600"
                  >
                    <div>
                      <p className="font-semibold">Logout</p>
                      <p className="mt-1 text-sm text-rose-100">
                        Sign out from this device and clear local session data.
                      </p>
                    </div>
                    <LogOut size={18} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function MissingAddressCard({ onAdd }) {
  return (
    <div className="rounded-2xl border border-dashed border-emerald-200 bg-emerald-50/70 px-4 py-4">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-emerald-700">
          <MapPin size={18} />
        </div>
        <div className="flex-1">
          <p className="text-xs uppercase tracking-[0.2em] text-emerald-700">
            Address
          </p>
          <p className="mt-1 text-sm leading-6 text-stone-600">
            No delivery address added yet.
          </p>
          <button
            type="button"
            onClick={onAdd}
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-stone-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-stone-800"
          >
            <PlusCircle size={16} />
            Add address
          </button>
        </div>
      </div>
    </div>
  );
}

function AddressForm({ value, onChange, onSubmit, onCancel }) {
  return (
    <form onSubmit={onSubmit} className="mt-5">
      <label
        htmlFor="profile-address"
        className="mb-2 flex items-center gap-2 text-sm font-semibold text-stone-700"
      >
        <MapPin size={16} className="text-emerald-700" />
        Address
      </label>
      <textarea
        id="profile-address"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={4}
        placeholder="House number, street, area, city, state, pincode"
        className="w-full resize-none rounded-2xl border border-stone-200 bg-[#f6f1e8] px-4 py-3 text-sm leading-6 text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-emerald-600"
      />
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={!value.trim()}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Save size={16} />
          Save address
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center justify-center rounded-full border border-stone-200 px-5 py-3 text-sm font-semibold text-stone-700 transition hover:border-stone-300 hover:bg-stone-50"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-stone-100 px-4 py-3">
      <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-stone-100 text-stone-700">
        <Icon size={18} />
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-stone-400">{label}</p>
        <p className="mt-1 text-sm font-medium leading-6 text-stone-700">{value}</p>
      </div>
    </div>
  );
}
