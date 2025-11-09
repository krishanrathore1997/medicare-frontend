"use client";

import { Toaster } from "react-hot-toast";

export const ToastProvider = () => {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      toastOptions={{
        duration: 3000,
        style: {
          borderRadius: "8px",
          padding: "12px 16px",
          color: "#fff",
          fontWeight: 500,
        },
      }}
    />
  );
};
