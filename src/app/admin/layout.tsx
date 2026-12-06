import type { Metadata } from "next";
import { ToastProvider } from "@/components/ui/Toaster";

export const metadata: Metadata = { title: "Administración", robots: { index: false, follow: false } };

export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return <ToastProvider>{children}</ToastProvider>;
}
