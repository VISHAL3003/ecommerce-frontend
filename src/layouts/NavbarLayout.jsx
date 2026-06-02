import Navbar from "@/components/Navbar/NavBar";
import { Outlet } from "react-router-dom";
import React from "react";

export default function NavbarLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}