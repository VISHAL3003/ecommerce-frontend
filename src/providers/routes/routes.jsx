import { Routes, Route } from "react-router-dom";

//Auth Pages
import SignIn from "@/pages/auth/SignIn";
import SignUp from "@/pages/auth/SignUp";

import Home from "@/pages/Home/Home";
import Shop from "@/pages/Shop/Shop";
import Profile from "@/pages/Profile/Profile";
import CartPage from "@/pages/Cart/Cart";
import ProductPage from "@/pages/product/Product";
import CheckoutPage from "@/pages/Checkout/Checkout";

import ToastLayout from "@/layouts/ToastLayout";
import NavbarLayout from "@/layouts/NavbarLayout";
import AuthLayout from "@/layouts/AuthLayout";

const Router = () => {
  return (
    <Routes>
      <Route element={<ToastLayout />}>
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />

        <Route element={<NavbarLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/products/:id" element={<ProductPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route element={<AuthLayout />}>
            <Route path="/profile" element={<Profile />} />
            <Route path="/cart" element={<CartPage />} />
          </Route>
        </Route>
      </Route>
    </Routes>
  );
};

export default Router;
