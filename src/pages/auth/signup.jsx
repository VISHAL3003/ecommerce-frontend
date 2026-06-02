import { Link } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  ArrowRight,
  LockKeyhole,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
  UserPlus,
} from "lucide-react";
import { signupSuccess } from "@/providers/redux/action/userAction";
import { useDispatch } from "react-redux";

const benefits = [
  "Faster checkout with saved account details",
  "Order history and profile access in one place",
  "Member-ready updates for offers and new drops",
];

const SignUp = () => {
  const dispatch = useDispatch();

  const initialValues = {
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  };

  const validationSchema = Yup.object({
    first_name: Yup.string().required("Name is required"),
    last_name: Yup.string().required("Last name is required"),
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    phone: Yup.string()
      .matches(/^[0-9]{10}$/, "Phone number must be 10 digits")
      .required("Phone number is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Confirm Password is required"),
  });

  const onSubmit = async (values) => {
    dispatch(signupSuccess(values));
  };

  const { errors, touched, values, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues,
      validationSchema,
      onSubmit,
    });

  return (
    <div className="min-h-screen bg-stone-950">
      <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
        <section className="flex items-center justify-center px-6 py-10 sm:px-8 lg:px-12">
          <div className="w-full max-w-2xl rounded-[2.25rem] border border-white/10 bg-[#f6f1e8] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)] sm:p-8">
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-700">
                New account
              </p>
              <h1 className="mt-3 text-3xl font-black tracking-[-0.03em] text-stone-950 sm:text-4xl">
                Create your ShopZone profile
              </h1>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                Set up your account to shop faster, manage orders, and keep your
                details ready for checkout.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                  icon={User}
                  label="First name"
                  id="first_name"
                  name="first_name"
                  placeholder="Enter first name"
                  value={values.first_name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.first_name && errors.first_name}
                />

                <FormField
                  icon={User}
                  label="Last name"
                  id="last_name"
                  name="last_name"
                  placeholder="Enter last name"
                  value={values.last_name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.last_name && errors.last_name}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                  icon={Mail}
                  label="Email"
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.email && errors.email}
                />

                <FormField
                  icon={Phone}
                  label="Phone number"
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="10 digit number"
                  value={values.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.phone && errors.phone}
                  pattern="[0-9]{10}"
                  maxLength={10}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                  icon={LockKeyhole}
                  label="Password"
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Create password"
                  value={values.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.password && errors.password}
                />

                <FormField
                  icon={ShieldCheck}
                  label="Confirm password"
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="Confirm password"
                  value={values.confirmPassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.confirmPassword && errors.confirmPassword}
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-stone-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-stone-800"
              >
                Create account
                <ArrowRight size={16} />
              </button>
            </form>

            <div className="mt-8 rounded-[1.5rem] bg-white p-5">
              <p className="text-sm text-stone-600">Already have an account?</p>
              <Link
                to="/signin"
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 transition hover:text-emerald-800"
              >
                Sign in instead
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        <section className="relative hidden overflow-hidden lg:flex">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(251,191,36,0.18),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.18),_transparent_25%)]" />
          <div className="relative flex w-full flex-col justify-between px-10 py-12 text-white xl:px-16">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-sm text-stone-200 backdrop-blur">
                <Sparkles size={16} className="text-amber-300" />
                Join ShopZone
              </div>
              <h2 className="mt-8 max-w-xl text-5xl font-black tracking-[-0.04em]">
                Start with an account built for smoother shopping.
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-8 text-stone-300">
                Create your profile once, then move through browsing, checkout,
                and account management with less friction.
              </p>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/8 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.28)] backdrop-blur-xl">
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400 text-stone-950">
                <UserPlus size={22} />
              </div>
              <h3 className="text-2xl font-black">What you unlock</h3>
              <div className="mt-5 space-y-3">
                {benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm text-stone-200"
                  >
                    {benefit}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

function FormField({
  icon: Icon,
  label,
  id,
  error,
  type = "text",
  ...inputProps
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 flex items-center gap-2 text-sm font-semibold text-stone-700"
      >
        <Icon size={16} className="text-emerald-700" />
        {label}
      </label>
      <input
        id={id}
        type={type}
        className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-emerald-600"
        {...inputProps}
      />
      {error && <div className="mt-2 text-sm text-rose-600">{error}</div>}
    </div>
  );
}

export default SignUp;
