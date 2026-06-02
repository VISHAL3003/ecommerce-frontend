import React, { createContext, useState, useContext } from "react";
import { FaTimes } from "react-icons/fa";

const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState(null);
  const [progress, setProgress] = useState(100);
  const duration = 10000;

  const addToast = (message, type) => {
    const id = Date.now();
    setToast({ id, message, type });
    setProgress(100);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev <= 0) {
          clearInterval(interval);
          setToast(null);
          return 100;
        }
        return prev - 100 / (duration / 100);
      });
    }, 100);

    setTimeout(() => {
      clearInterval(interval);
      removeToast();
    }, duration);
  };

  const removeToast = () => {
    setToast(null);
    setProgress(100);
  };

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      {toast && (
        <div
          style={{
            position: "fixed",
            top: "16px",
            right: "16px",
            zIndex: 9999,
            backgroundColor: toast.type === "success" ? "#22c55e" : "#dc2626",
            color: "white",
            borderRadius: "8px",
            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "12px",
            minWidth: "250px",
            maxWidth: "400px",
            fontFamily: "Arial, sans-serif",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              width: "100%",
            }}
          >
            {/* Toast message */}
            <span style={{ flex: 1 }}>{toast.message}</span>
            {/* Close Button */}
            <div
              onClick={removeToast}
              style={{
                marginLeft: "16px",
                cursor: "pointer",
                padding: "4px",
                borderRadius: "50%",
                backgroundColor: "rgba(255, 255, 255, 0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FaTimes />
            </div>
          </div>
          {/* Progress Bar */}
          <div
            style={{
              width: "100%",
              backgroundColor: "#d1d5db",
              height: "4px",
              borderRadius: "4px",
              marginTop: "8px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: "100%",
                backgroundColor: "white",
                transition: "width 0.1s linear",
              }}
            />
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
};
