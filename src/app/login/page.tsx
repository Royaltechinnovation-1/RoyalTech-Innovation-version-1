import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/components/dashboard/LoginForm";
import "@/styles/dashboard.css";

export const metadata: Metadata = {
  title: { absolute: "Dashboard Login | RoyalTech Innovation" },
  description: "Sign in to the RoyalTech Innovation internal dashboard.",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: "/login" },
};

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="login-page">
          <div className="login-card">
            <h1>RoyalTech Dashboard</h1>
            <p>Loading sign-in…</p>
          </div>
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
