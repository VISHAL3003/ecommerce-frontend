import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { ArrowRight, LockKeyhole, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { login } from "@/providers/redux/action/authAction";
import { useDispatch, useSelector } from "react-redux";
import secureLocalStorage from "react-secure-storage";
import { useAuth } from "@/context/AuthContext";

const perks = [
  "Track orders and recent purchases in one place",
  "Save your account details for faster checkout",
  "Access member-only offers and fresh weekly drops",
];

const SignIn = () => {
  const dispatch = useDispatch();
  const { setToken } = useAuth();
  const navigate = useNavigate();

  const initialValues = {
    email: "",
    password: "",
  };

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  const onSubmit = async (values) => {
    await dispatch(login(values));
    const token = secureLocalStorage.getItem("token");
    if (token) {
      setToken(token);
    }
  };

  const status = useSelector((state) => state.auth.success);

  useEffect(() => {
    if (status && status.message) {
      navigate("/");
    }
  }, [navigate, status]);

  const { errors, touched, values, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues,
      validationSchema,
      onSubmit,
    });

  return (
    <div className="min-h-screen bg-stone-950">
      <div className="grid min-h-screen lg:grid-cols-[0.95fr_1.05fr]">
        <section className="relative hidden overflow-hidden lg:flex">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(251,191,36,0.18),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.18),_transparent_25%)]" />
          <div className="relative flex w-full flex-col justify-between px-10 py-12 text-white xl:px-16">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-sm text-stone-200 backdrop-blur">
                <Sparkles size={16} className="text-amber-300" />
                Welcome back
              </div>
              <h1 className="mt-8 max-w-xl text-5xl font-black tracking-[-0.04em]">
                Sign in to continue your cleaner, faster shopping experience.
              </h1>
              <p className="mt-5 max-w-lg text-lg leading-8 text-stone-300">
                Access your profile, orders, saved details, and everything else that
                makes returning to the store feel seamless.
              </p>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/8 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.28)] backdrop-blur-xl">
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400 text-stone-950">
                <ShieldCheck size={22} />
              </div>
              <h2 className="text-2xl font-black">Why sign in?</h2>
              <div className="mt-5 space-y-3">
                {perks.map((perk) => (
                  <div
                    key={perk}
                    className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm text-stone-200"
                  >
                    {perk}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center px-6 py-10 sm:px-8 lg:px-12">
          <div className="w-full max-w-xl rounded-[2.25rem] border border-white/10 bg-[#f6f1e8] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)] sm:p-8">
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-700">
                Account access
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-[-0.03em] text-stone-950 sm:text-4xl">
                Sign in to ShopZone
              </h2>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                Enter your account details to continue shopping, manage orders, and
                keep your profile up to date.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 flex items-center gap-2 text-sm font-semibold text-stone-700"
                >
                  <Mail size={16} className="text-emerald-700" />
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-emerald-600"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.email && touched.email && (
                  <div className="mt-2 text-sm text-rose-600">{errors.email}</div>
                )}
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 flex items-center gap-2 text-sm font-semibold text-stone-700"
                >
                  <LockKeyhole size={16} className="text-emerald-700" />
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-emerald-600"
                  value={values.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.password && touched.password && (
                  <div className="mt-2 text-sm text-rose-600">{errors.password}</div>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-stone-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-stone-800"
              >
                Sign in
                <ArrowRight size={16} />
              </button>
            </form>

            <div className="mt-8 rounded-[1.5rem] bg-white p-5">
              <p className="text-sm text-stone-600">
                Don&apos;t have an account?
              </p>
              <Link
                to="/signup"
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 transition hover:text-emerald-800"
              >
                Create your account
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default SignIn;
