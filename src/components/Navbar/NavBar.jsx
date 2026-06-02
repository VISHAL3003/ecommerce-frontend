import React from "react";
import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, User, Sparkles, ChevronRight } from "lucide-react";
import secureLocalStorage from "react-secure-storage";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
];

const navLinkClass = ({ isActive }) =>
  [
    "rounded-full px-4 py-2 text-sm font-medium transition",
    isActive
      ? "bg-stone-950 text-white shadow-sm"
      : "text-stone-600 hover:bg-stone-100 hover:text-stone-950",
  ].join(" ");

const Navbar = () => {
  const rawUser = secureLocalStorage.getItem("user");
  const parsedUser =
    typeof rawUser === "string"
      ? (() => {
          try {
            return JSON.parse(rawUser);
          } catch {
            return null;
          }
        })()
      : rawUser && typeof rawUser === "object"
        ? rawUser
        : null;

  const initial = parsedUser?.name?.[0]?.toUpperCase();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-stone-950/88 px-4 py-4 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-[1.75rem] border border-white/10 bg-white/6 px-4 py-3 shadow-[0_16px_40px_rgba(0,0,0,0.22)] backdrop-blur md:px-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-400 text-stone-950 shadow-lg shadow-amber-500/20">
            <Sparkles size={20} />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-300">
              ShopZone
            </p>
            <p className="text-sm text-stone-300">Curated everyday picks</p>
          </div>
        </Link>

        <div className="hidden items-center rounded-full border border-white/10 bg-white/5 p-1 md:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <Link
            to="/shop"
            className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 lg:inline-flex"
          >
            New arrivals
            <ChevronRight size={16} className="text-amber-300" />
          </Link>

          <Link
            to="/cart"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-stone-100 transition hover:bg-white/10 hover:text-white"
            aria-label="Cart"
          >
            <ShoppingBag size={18} />
          </Link>

          {initial ? (
            <Link
              to="/profile"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-400 text-sm font-bold text-stone-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-300"
              aria-label="Profile"
            >
              {initial}
            </Link>
          ) : (
            <Link
              to="/signin"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-stone-100 transition hover:bg-white/10 hover:text-white"
              aria-label="Sign in"
            >
              <User size={18} />
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
