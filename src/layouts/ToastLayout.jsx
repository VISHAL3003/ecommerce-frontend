import React, { useEffect } from "react";
import { useToast } from "@/context/ToastContext";
import { useDispatch, useSelector } from "react-redux";
import { Outlet } from "react-router-dom";
import { errorReset } from "@/providers/redux/action/errorAction";

const ToastHandler = () => {
  const { addToast } = useToast();
  const dispatch = useDispatch();
  const error = useSelector((state) => state.error?.error);

  const success = [
    useSelector((state) => state.user?.success),
    useSelector((state) => state.auth?.success),
    // useSelector((state) => state.cart?.success),
  ];

  useEffect(() => {
    success.forEach((success) => {
      if (success?.message) {
        addToast(success.message, "success");
      }
    });
  }, [...success]);

  useEffect(() => {
    if (error) {
      addToast(error, "error");
      dispatch(errorReset());
    }
  }, [error]);

  return null;
};

export default function ToastLayout() {
  return (
    <>
      <ToastHandler />
      <Outlet />
    </>
  );
}
