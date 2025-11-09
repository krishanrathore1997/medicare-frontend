import toast, { ToastOptions } from "react-hot-toast";

const defaultOptions: ToastOptions = {
  duration: 3000,
  position: "top-right",
  style: {
    borderRadius: "8px",
    padding: "12px 16px",
    color: "#fff",
    fontWeight: 500,
  },
};

export const showToast = {
  success: (message: string, options?: ToastOptions) =>
    toast.success(message, { ...defaultOptions, ...options, style: { ...defaultOptions.style, background: "#16a34a", ...(options?.style || {}) } }),
  error: (message: string, options?: ToastOptions) =>
    toast.error(message, { ...defaultOptions, ...options, style: { ...defaultOptions.style, background: "#dc2626", ...(options?.style || {}) } }),
  info: (message: string, options?: ToastOptions) =>
    toast(message, { ...defaultOptions, ...options, style: { ...defaultOptions.style, background: "#2563eb", ...(options?.style || {}) } }),
  loading: (message: string, options?: ToastOptions) =>
    toast.loading(message, { ...defaultOptions, ...options, style: { ...defaultOptions.style, background: "#f59e0b", ...(options?.style || {}) } }),
  dismiss: (id?: string | number) => {
    if (id === undefined) return toast.dismiss();
    return toast.dismiss(String(id));
  },
};
