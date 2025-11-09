// src/app/login/layout.tsx
import type { ReactNode } from "react";

/**
 * Minimal layout for login route.
 * Keeps the structure simple — all UI is handled inside page.tsx.
 */
export default function LoginLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
